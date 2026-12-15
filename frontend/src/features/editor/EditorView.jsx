import { useState, useContext, useEffect, useCallback } from 'react'
import EditorHeader from './EditorHeader'
import DynamicFormBuilder from './DynamicFormBuilder'
import LivePreviewer from './LivePreviewer'
import IntroSelector from './IntroSelector'
import { ViewContext } from '../../context/NavContext'
import { useAuth } from '../../context/AuthContext'
import { useWallet } from '../../context/WalletContext'
import CheckoutModal from '../../components/ui/CheckoutModal'
import { saveMoment, updateMoment, getMoment } from '../../services/api'
import { uploadImage, getFirebaseToken, base64ToFile } from '../../services/cloudinary'
import './editor.css'

export default function EditorView() {
  const [currentView, navigateTo, selectedTemplate, setSelectedTemplate, templateCustomization, setTemplateCustomization, transitionRef, sharedMomentId, setSharedMomentId, editingMomentId, setEditingMomentId, selectedIntroId, setSelectedIntroId] = useContext(ViewContext)
  const { currentUser, openAuthModal } = useAuth()
  const { balance, unlockedTemplates, templatePrices, unlock } = useWallet()
  const [checkoutTarget, setCheckoutTarget] = useState(null)
  const [isUnlocking, setIsUnlocking] = useState(false)
  const [isSharing, setIsSharing] = useState(false)
  const [refreshKey, setRefreshKey] = useState(0)
  const [isMobileFullPreview, setIsMobileFullPreview] = useState(false)
  const [deviceView, setDeviceView] = useState('desktop')
  const [isMuted, setIsMuted] = useState(false)
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false)
  const [momentTitle, setMomentTitle] = useState('')

  // New States for Intro
  const [step, setStep] = useState(0) // 0: Intro Selection, 1: Moment Edit

  const [customization, setCustomization] = useState({
    recipientName: '',
    message: '',
    letterTitle: '',
    letterBody: ''
  })
  const [saveStatus, setSaveStatus] = useState('idle')
  const [currentMomentStatus, setCurrentMomentStatus] = useState('draft')
  const [activeField, setActiveField] = useState({ stateKey: '', index: 0, isFocus: false })

  const handleActiveFieldChange = useCallback((stateKey, index = 0, isFocus = true) => {
    setActiveField({ stateKey, index, isFocus })
    // If the user focuses any field after a save, unlock the Save Draft button immediately.
    // We compare with the live saveStatus via a functional updater so we don't need it in deps.
    if (isFocus) {
      setSaveStatus(prev => prev === 'saved' ? 'idle' : prev)
    }
  }, [])

  // Fetch existing moment data if editing
  useEffect(() => {
    if (editingMomentId) {
      getMoment(editingMomentId)
        .then(data => {
          if (data) {
            if (data.status) {
              setCurrentMomentStatus(data.status)
            }
            if (data.title) {
              setMomentTitle(data.title)
            }
          }
        })
        .catch(err => console.error("Error fetching moment for editor:", err))
    } else {
      setCurrentMomentStatus('draft')
      setMomentTitle('')
    }
  }, [editingMomentId])


  // Synchronize with selected template defaults or global saved data
  useEffect(() => {
    if (selectedTemplate) {
      if (templateCustomization && templateCustomization[selectedTemplate.id]) {
        // Load saved customizations
        setCustomization(templateCustomization[selectedTemplate.id])
        setSaveStatus('saved') // Mark as saved if loading existing data

      } else if (selectedTemplate.id === 'birthday-mosaic') {
        // Load birthday-specific defaults
        setCustomization({
          recipientName: selectedTemplate.defaults?.recipientName || 'Rashmii',
          personalMessage: selectedTemplate.defaults?.personalMessage || '',
          images: selectedTemplate.defaults?.images || [null, null, null, null, null]
        })
        setSaveStatus('idle')
      } else {
        // Load generic defaults based on schema or template desc
        const defaults = {}
        if (selectedTemplate.schema) {
          selectedTemplate.schema.forEach(field => {
            if ((field.type === 'grouped-array' || field.type === 'text-group') && field.fields) {
              field.fields.forEach(subField => {
                defaults[subField.stateKey] = selectedTemplate.defaults?.[subField.stateKey] || ''
              })
            } else if (field.stateKey) {
              defaults[field.stateKey] = selectedTemplate.defaults?.[field.stateKey] || ''
            }
          })
        }
        setCustomization(defaults)
        setSaveStatus('idle')
      }
    }
  }, [selectedTemplate, templateCustomization])

  const handleUpdate = (key, value) => {
    setCustomization(prev => ({ ...prev, [key]: value }))
    setSaveStatus('idle') // Any change resets the save status to allow re-saving
  }

  const handleShare = async () => {
    if (!editingMomentId) return

    setSaveStatus('sharing')
    try {
      await updateMoment(editingMomentId, {
        templateId: selectedTemplate.id,
        title: momentTitle.trim() || selectedTemplate.title,
        status: 'shared',
        customization: customization,
        introId: selectedIntroId || 'bubble-burst-2.0',
        senderName: currentUser?.displayName || currentUser?.email?.split('@')[0] || "Someone Special"
      })
      setSharedMomentId(editingMomentId)

      // Only refetch globally if necessary, but here we transition view
      sessionStorage.setItem('forceMomentsRefetch', 'true')
      
      setSaveStatus('saved')
      
      // Delay navigation slightly so user sees 'Sharing...' then 'Saved' then transitions
      setTimeout(() => {
        navigateTo('share')
      }, 500)
    } catch (error) {
      console.error("Failed to share moment:", error)
      setSaveStatus('idle')
      alert("Failed to share. Please try again.")
    }
  }

  const handleConfirmUnlock = async () => {
    if (!checkoutTarget) return
    setIsUnlocking(true)
    try {
      await unlock(checkoutTarget.id)
      setCheckoutTarget(null)
      // Call handleShare immediately
      await handleShare()
    } catch (err) {
      console.error("Unlock failed in EditorView:", err)
      alert("Failed to unlock template. Please try again.")
    } finally {
      setIsUnlocking(false)
    }
  }

  const handleShareCheck = async () => {
    const isUnlocked = unlockedTemplates?.includes(selectedTemplate?.id)
    if (!isUnlocked) {
      setCheckoutTarget({
        ...selectedTemplate,
        price: templatePrices[selectedTemplate.id] || 0
      })
      return
    }
    await handleShare()
  }

  const handleSave = async () => {
    if (!currentUser) {
      openAuthModal()
      return false
    }
    
    setSaveStatus('saving')

    try {
      // 1. Check for any base64 images that need uploading
      const filteredCustomization = { ...customization }
      const token = await getFirebaseToken()

      for (const [key, value] of Object.entries(customization)) {
        if (Array.isArray(value)) {
          const newArray = [...value]
          let changed = false
          for (let i = 0; i < newArray.length; i++) {
            if (typeof newArray[i] === 'string' && newArray[i].startsWith('data:image')) {
              const file = base64ToFile(newArray[i], 'image.jpg')
              const url = await uploadImage(file, token)
              newArray[i] = url
              changed = true
            }
          }
          if (changed) filteredCustomization[key] = newArray
        }
        else if (typeof value === 'string' && value.startsWith('data:image')) {
          const file = base64ToFile(value, 'image.jpg')
          const url = await uploadImage(file, token)
          filteredCustomization[key] = url
        }
      }

      // 2. Prepare payload
      const momentData = {
        templateId: selectedTemplate.id,
        customization: filteredCustomization,
        status: currentMomentStatus || 'draft',
        title: momentTitle.trim() || selectedTemplate.title,
        introId: selectedIntroId || 'bubble-burst-2.0',
        senderName: currentUser?.displayName || currentUser?.email?.split('@')[0] || "Someone Special"
      }

      // 3. Save or Update in database
      let savedMoment
      if (editingMomentId) {
        savedMoment = await updateMoment(editingMomentId, momentData)
      } else {
        savedMoment = await saveMoment(momentData)
        if (savedMoment?.id) {
          setEditingMomentId(savedMoment.id)
        }
      }

      // 4. Update local state
      if (setTemplateCustomization) {
        setTemplateCustomization(prev => ({ ...prev, [selectedTemplate.id]: filteredCustomization }))
      }
      setCustomization(filteredCustomization)
      setSaveStatus('saved')
      sessionStorage.setItem('forceMomentsRefetch', 'true')

      setIsSidebarCollapsed(true);
      if (typeof window !== 'undefined' && window.innerWidth <= 768) {
        setIsMobileFullPreview(true);
      }

      // Force a re-render of the LivePreviewer and reset active field to resume normal flow
      setActiveField({ stateKey: '', index: 0, isFocus: false })
      setRefreshKey(prev => prev + 1)

      return true // Success
    } catch (error) {
      console.error("Failed to save moment:", error)
      setSaveStatus('idle')
      alert("Something went wrong! Save failed. Please try again.")
      return false // Failed
    }
  }

  // Pre-rendering safety check
  if (currentView !== 'editor') return null

  return (
    <div className={`editor-container animate-in fade-in duration-700 ${isMobileFullPreview ? 'mobile-preview-fullscreen' : ''}`}>
      <EditorHeader 
        onRefresh={() => setRefreshKey(prev => prev + 1)} 
        onFullScreen={() => setIsMobileFullPreview(prev => !prev)} 
        isMobileFullPreview={isMobileFullPreview}
        deviceView={deviceView}
        setDeviceView={setDeviceView}
        isMuted={isMuted}
        setIsMuted={setIsMuted}
      />

      <main className="editor-main">
        <DynamicFormBuilder
          template={selectedTemplate}
          customization={customization}
          onUpdate={handleUpdate}
          onSave={handleSave}
          onShare={handleShareCheck}
          saveStatus={saveStatus}
          setSaveStatus={setSaveStatus}
          currentMomentStatus={currentMomentStatus}
          selectedIntroId={selectedIntroId}
          setSelectedIntroId={setSelectedIntroId}
          currentUser={currentUser}
          onActiveFieldChange={handleActiveFieldChange}
          isSidebarCollapsed={isSidebarCollapsed}
          onEditClick={() => setIsSidebarCollapsed(false)}
          onCollapseClick={() => setIsSidebarCollapsed(true)}
          momentTitle={momentTitle}
          setMomentTitle={setMomentTitle}
        />

        <LivePreviewer
          template={selectedTemplate}
          customization={customization}
          refreshKey={refreshKey}
          introId={selectedIntroId || 'bubble-burst-2.0'}
          senderName={currentUser?.displayName || currentUser?.email?.split('@')[0]}
          isMobileFullPreview={isMobileFullPreview}
          setIsMobileFullPreview={setIsMobileFullPreview}
          deviceView={deviceView}
          activeField={activeField}
          isMuted={isMuted}
          isEditorModeActive={saveStatus !== 'saved'}
          isSidebarCollapsed={isSidebarCollapsed}
          setIsSidebarCollapsed={setIsSidebarCollapsed}
          onShare={handleShareCheck}
          saveStatus={saveStatus}
        />
      </main>

      {checkoutTarget && (
        <CheckoutModal
          isOpen={!!checkoutTarget}
          onClose={() => setCheckoutTarget(null)}
          template={checkoutTarget}
          userBalance={balance}
          onConfirm={handleConfirmUnlock}
          onBuyWishbits={() => navigateTo('pricing')}
          isProcessing={isUnlocking}
        />
      )}
    </div>
  )
}
