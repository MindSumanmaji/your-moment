import { useState, useRef, useEffect, useCallback, useMemo } from 'react'
import { uploadImage } from '../../services/cloudinary'
import { intros } from '../../data/intros'
import Cropper from 'react-easy-crop'
import 'react-easy-crop/react-easy-crop.css'
import OnboardingTour from './OnboardingTour'


// ── SUB-COMPONENT: INTRO SELECTION FIELD ──────────────────────────────────────
function IntroSelectionField({ selectedIntroId, onSelect }) {
  return (
    <div className="ep-section editor-section">
      <div className="ep-section-header">
        <span className="ep-section-num">00</span>
        <span className="ep-section-title">Intro Animation</span>
        <div className="ep-section-line" />
      </div>
      <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.4)', marginBottom: '16px', lineHeight: 1.5 }}>
        Choose how your moment will be revealed to the receiver.
      </p>
      
      <div className="intro-options-scroll" style={{ 
        display: 'flex', 
        gap: '12px', 
        overflowX: 'auto', 
        paddingBottom: '16px'
      }}>
        {intros.map(intro => (
          <div 
            key={intro.id}
            onClick={() => onSelect(intro.id)}
            style={{ 
              minWidth: '120px',
              maxWidth: '120px',
              borderRadius: '12px', 
              overflow: 'hidden',
              cursor: 'pointer',
              border: selectedIntroId === intro.id ? '2px solid #f472b6' : '1px solid rgba(255,255,255,0.1)',
              background: selectedIntroId === intro.id ? 'rgba(244,114,182,0.1)' : 'rgba(255,255,255,0.02)',
              transition: 'all 0.2s',
              flexShrink: 0
            }}
          >
             <div style={{ height: '70px', background: '#111', position: 'relative' }}>
                <img 
                    src={intro.thumbnail} 
                    alt={intro.title} 
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                    onError={(e) => { 
                        e.target.style.display = 'none'; 
                        e.target.nextSibling.style.display = 'flex'; 
                    }} 
                />
                <div style={{ 
                    display: 'none', 
                    width: '100%', 
                    height: '100%', 
                    alignItems: 'center', 
                    justifyContent: 'center', 
                    background: 'linear-gradient(45deg, #f472b6, #c084fc)' 
                }}>
                   <span style={{ fontSize: '20px' }}>✨</span>
                </div>
             </div>
             <div style={{ padding: '8px' }}>
                <h4 style={{ fontSize: '11px', color: 'white', fontWeight: 600, textAlign: 'center', margin: 0 }}>{intro.title}</h4>
             </div>
          </div>
        ))}
      </div>
    </div>
  )
}

// ── SUB-COMPONENT: SENDER NAME FIELD ─────────────────────────────────────────
function SenderNameField({ currentUser }) {
  const [showTooltip, setShowTooltip] = useState(false)
  const name = currentUser?.displayName || currentUser?.email?.split('@')[0] || "Someone Special"

  return (
    <div className="ep-section editor-section">
      <div className="ep-section-header">
        <span className="ep-section-num">01</span>
        <span className="ep-section-title">Sender Identity</span>
        <div className="ep-section-line" />
      </div>
      <div className="ep-field">
        <div className="ep-input" style={{ 
          background: 'rgba(255,255,255,0.02)', 
          color: 'rgba(255,255,255,0.5)',
          cursor: 'not-allowed',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '10px',
          position: 'relative'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
            </svg>
            {name}
          </div>

          <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
            <button
              type="button"
              onMouseEnter={() => setShowTooltip(true)}
              onMouseLeave={() => setShowTooltip(false)}
              onClick={() => setShowTooltip(!showTooltip)}
              style={{
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '50%',
                width: '18px',
                height: '18px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'help',
                color: 'rgba(255,255,255,0.4)',
                fontSize: '10px',
                fontFamily: 'serif',
                fontWeight: 'bold',
                pointerEvents: 'auto'
              }}
            >
              i
            </button>
            {showTooltip && (
              <div style={{
                position: 'absolute',
                bottom: 'calc(100% + 10px)',
                right: '0',
                width: '200px',
                padding: '10px 12px',
                background: '#1a1a1f',
                border: '1px solid rgba(255,255,255,0.15)',
                borderRadius: '8px',
                boxShadow: '0 10px 25px rgba(0,0,0,0.5)',
                fontSize: '11px',
                lineHeight: '1.4',
                color: 'rgba(255,255,255,0.8)',
                zIndex: 100,
                pointerEvents: 'none'
              }}>
                This name is pulled from your account profile. To change it, please update your name in <strong>Account Settings</strong>.
                <div style={{
                  position: 'absolute',
                  top: '100%',
                  right: '4px',
                  border: '6px solid transparent',
                  borderTopColor: '#1a1a1f'
                }} />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

// ── SUB-COMPONENT: IMAGE GALLERY FIELD ────────────────────────────────────────
function ImageGalleryField({ field, customization, onUpdate, sectionIndex, onActiveItem }) {
  const { label, description, maxCount, stateKey, hasCaptions, captionStateKey, defaultCaptions } = field
  const images = customization[stateKey] || Array(maxCount).fill(null)
  const captions = hasCaptions ? (customization[captionStateKey] || defaultCaptions || Array(maxCount).fill('')) : null
  
  const hiddenFileInput = useRef(null)
  const [activeIndex, setActiveIndex] = useState(null)

  // Crop states
  const [cropImg, setCropImg] = useState(null)
  const [cropIndex, setCropIndex] = useState(null)

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0]
    if (!file || activeIndex === null) return
    const reader = new FileReader()
    reader.onload = (ev) => {
      setCropImg(ev.target.result)
      setCropIndex(activeIndex)
      setActiveIndex(null) // Reset
    }
    reader.readAsDataURL(file)
    // Clear the input value so the same file can be uploaded again if removed
    e.target.value = ''
  }

  const handleRemoveImage = (index) => {
    const newImages = [...images]
    newImages[index] = null
    onUpdate(stateKey, newImages)
  }

  const triggerUpload = (index) => {
    setActiveIndex(index)
    hiddenFileInput.current?.click()
  }

  return (
    <div className="ep-section editor-section">
      <div className="ep-section-header">
        <span className="ep-section-num">0{sectionIndex}</span>
        <span className="ep-section-title">{label}</span>
        <div className="ep-section-line" />
      </div>
      {description && (
        <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.4)', marginBottom: '12px', lineHeight: 1.5 }}>
          {description}
        </p>
      )}

      {/* Hidden single file input used by all buttons */}
      <input
        ref={hiddenFileInput}
        type="file"
        accept="image/*"
        style={{ display: 'none' }}
        onChange={handleImageUpload}
      />

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px 10px' }}>
        {Array.from({ length: maxCount }).map((_, i) => (
          <div key={i} style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div style={{ position: 'relative' }} onClick={() => onActiveItem?.(stateKey, i, true)}>
            {images[i] ? (
              <div style={{
                position: 'relative', borderRadius: '12px', overflow: 'hidden',
                aspectRatio: '3/4', border: '1px solid rgba(236,72,153,0.4)',
                display: 'flex', flexDirection: 'column'
              }}>
                <div style={{ flex: 1, overflow: 'hidden', position: 'relative', background: '#111' }}>
                  <img
                    src={images[i]}
                    alt={`${label} ${i + 1}`}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                  />
                </div>
                
                <div style={{ display: 'flex', gap: '0', background: 'rgba(0,0,0,0.85)', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      onActiveItem?.(stateKey, i, true)
                      setCropImg(images[i])
                      setCropIndex(i)
                    }}
                    style={{
                      flex: 1, padding: '8px 0', background: 'transparent',
                      border: 'none', borderRight: '1px solid rgba(255,255,255,0.08)',
                      color: 'rgba(255,255,255,0.75)', cursor: 'pointer', fontSize: '10px',
                      fontWeight: 'bold', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '2px'
                    }}
                  >
                    ✦ Adjust
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      onActiveItem?.(stateKey, i, true)
                      setActiveIndex(i)
                      hiddenFileInput.current?.click()
                    }}
                    style={{
                      flex: 1, padding: '8px 0', background: 'transparent',
                      border: 'none', borderRight: '1px solid rgba(255,255,255,0.08)',
                      color: 'rgba(255,255,255,0.75)', cursor: 'pointer', fontSize: '10px',
                      fontWeight: 'bold', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '2px'
                    }}
                  >
                    ↑ Change
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      onActiveItem?.(stateKey, i, true)
                      handleRemoveImage(i)
                    }}
                    style={{
                      flex: 1, padding: '8px 0', background: 'transparent',
                      border: 'none',
                      color: 'rgba(255,100,100,0.85)', cursor: 'pointer', fontSize: '10px',
                      fontWeight: 'bold', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '2px'
                    }}
                  >
                    × Remove
                  </button>
                </div>
              </div>
            ) : (
              <button
                onClick={() => triggerUpload(i)}
                style={{
                  width: '100%', aspectRatio: '3/4', borderRadius: '12px',
                  border: '1.5px dashed rgba(236,72,153,0.35)',
                  background: 'rgba(236,72,153,0.05)',
                  cursor: 'pointer', color: 'rgba(255,255,255,0.4)',
                  display: 'flex', flexDirection: 'column',
                  alignItems: 'center', justifyContent: 'center', gap: '8px',
                  fontSize: '12px', transition: 'all 0.2s'
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = 'rgba(236,72,153,0.7)'
                  e.currentTarget.style.background = 'rgba(236,72,153,0.1)'
                  e.currentTarget.style.color = 'rgba(255,255,255,0.7)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = 'rgba(236,72,153,0.35)'
                  e.currentTarget.style.background = 'rgba(236,72,153,0.05)'
                  e.currentTarget.style.color = 'rgba(255,255,255,0.4)'
                }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <rect x="3" y="3" width="18" height="18" rx="2"/>
                  <circle cx="8.5" cy="8.5" r="1.5"/>
                  <path d="m21 15-5-5L5 21"/>
                </svg>
                <span>Photo {i + 1}</span>
              </button>
            )}
            </div>
            
            {hasCaptions && (
              <div className="ep-field" style={{ margin: 0 }}>
                <TextListItem 
                  value={captions[i]} 
                  index={i} 
                  onUpdate={(idx, val) => {
                    const newCaptions = [...captions]
                    newCaptions[idx] = val
                    onUpdate(captionStateKey, newCaptions)
                  }} 
                  onFocus={(isFocus = true) => onActiveItem?.(captionStateKey, i, isFocus)} 
                  maxLength={field.captionMaxLength}
                />
              </div>
            )}
          </div>
        ))}
      </div>

      <CropModal
        isOpen={cropImg !== null}
        image={cropImg}
        aspect={field.aspect || 120/170}
        onSave={(croppedBase64) => {
          const newImages = [...images]
          newImages[cropIndex] = croppedBase64
          onUpdate(stateKey, newImages)
        }}
        onClose={() => {
          setCropImg(null)
          setCropIndex(null)
        }}
      />
    </div>
  )
}

function CropModal({ isOpen, image, aspect = 3/4, onSave, onClose }) {
  const [crop, setCrop] = useState({ x: 0, y: 0 })
  const [zoom, setZoom] = useState(1)
  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null)
  const [isProcessing, setIsProcessing] = useState(false)

  const onCropComplete = useCallback((croppedArea, croppedAreaPixels) => {
    setCroppedAreaPixels(croppedAreaPixels)
  }, [])

  const handleSave = async () => {
    if (!image || !croppedAreaPixels) return
    try {
      setIsProcessing(true)
      const croppedBase64 = await getCroppedImgBase64(image, croppedAreaPixels)
      onSave(croppedBase64)
      onClose()
    } catch (e) {
      console.error("Cropping error:", e)
    } finally {
      setIsProcessing(false)
    }
  }

  if (!isOpen || !image) return null

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 1000,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: 'rgba(0,0,0,0.85)', padding: '16px', backdropFilter: 'blur(8px)'
    }}>
      <div style={{
        background: '#121212', border: '1px solid rgba(255,255,255,0.08)',
        borderRadius: '24px', width: '100%', maxWidth: '420px',
        overflow: 'hidden', display: 'flex', flexDirection: 'column',
        boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.5)'
      }}>
        {/* Header */}
        <div style={{
          padding: '16px 24px', borderBottom: '1px solid rgba(255,255,255,0.05)',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center'
        }}>
          <h3 style={{ margin: 0, color: 'white', fontWeight: 900, fontSize: '18px' }}>Adjust Photo</h3>
          <button 
            onClick={onClose}
            style={{
              background: 'rgba(255,255,255,0.05)', border: 'none', color: 'rgba(255,255,255,0.6)',
              cursor: 'pointer', fontSize: '18px', width: '28px', height: '28px',
              borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}
          >×</button>
        </div>

        {/* Cropper Container */}
        <div style={{ position: 'relative', height: '320px', background: '#000' }}>
          <style>{`
            .react-easy-crop-container img,
            .react-easy-crop_Container img,
            img.react-easy-crop_Image,
            img.react-easy-crop-image {
              max-width: none !important;
              max-height: none !important;
            }
            .custom-crop-area {
              border: 2px dotted rgba(255, 255, 255, 0.5) !important;
              box-shadow: 0 0 0 9999px rgba(0, 0, 0, 0.6) !important;
            }
          `}</style>
          <Cropper
            image={image}
            crop={crop}
            zoom={zoom}
            aspect={aspect}
            showGrid={false}
            onCropChange={setCrop}
            onCropComplete={onCropComplete}
            onZoomChange={setZoom}
            classes={{
              cropAreaClassName: 'custom-crop-area'
            }}
          />
        </div>

        {/* Footer */}
        <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px', background: '#121212' }}>
          {/* Zoom Slider */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: 'rgba(255,255,255,0.4)' }}>
              <span>Zoom Level</span>
              <span>{(zoom * 100).toFixed(0)}%</span>
            </div>
            <input
              type="range"
              min={1}
              max={3}
              step={0.01}
              value={zoom}
              onChange={(e) => setZoom(parseFloat(e.target.value))}
              style={{
                width: '100%', accentColor: '#ec4899', height: '4px',
                background: 'rgba(255,255,255,0.1)', borderRadius: '2px', cursor: 'pointer'
              }}
            />
          </div>

          {/* Buttons */}
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
            <button
              onClick={onClose}
              style={{
                padding: '10px 16px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)',
                background: 'transparent', color: 'white', fontWeight: 'bold', fontSize: '13px', cursor: 'pointer'
              }}
            >Cancel</button>
            <button
              onClick={handleSave}
              disabled={isProcessing}
              style={{
                padding: '10px 24px', borderRadius: '12px', border: 'none',
                background: 'linear-gradient(to right, #ec4899, #f43f5e)',
                color: 'white', fontWeight: 'bold', fontSize: '13px', cursor: 'pointer',
                opacity: isProcessing ? 0.6 : 1
              }}
            >{isProcessing ? 'Processing...' : 'Apply Crop'}</button>
          </div>
        </div>
      </div>
    </div>
  )
}

async function getCroppedImgBase64(imageSrc, pixelCrop) {
  const image = new Image()
  image.src = imageSrc
  await new Promise((resolve, reject) => {
    image.onload = resolve
    image.onerror = reject
  })

  const canvas = document.createElement('canvas')
  const ctx = canvas.getContext('2d')

  canvas.width = pixelCrop.width
  canvas.height = pixelCrop.height

  ctx.drawImage(
    image,
    pixelCrop.x,
    pixelCrop.y,
    pixelCrop.width,
    pixelCrop.height,
    0,
    0,
    pixelCrop.width,
    pixelCrop.height
  )

  return canvas.toDataURL('image/jpeg', 0.9)
}

// ── SUB-COMPONENT: TEXT AREA FIELD ───────────────────────────────────────────
function TextAreaField({ field, customization, onUpdate, sectionIndex, onActiveItem }) {
  const { label, placeholder, stateKey, maxLength } = field
  const externalValue = customization[stateKey] || ''

  // Local state prevents cursor jumping on every parent re-render
  const [localValue, setLocalValue] = useState(externalValue)
  const debounceRef = useRef(null)

  // Sync local state if the external value changes from a source OTHER than typing
  // (e.g. loading a saved moment or switching templates)
  useEffect(() => {
    setLocalValue(externalValue)
  }, [stateKey, customization[stateKey] === '' ? '' : undefined])

  const handleChange = useCallback((e) => {
    const val = e.target.value
    setLocalValue(val)
    // Debounce the parent update so preview stays live without cursor thrash
    if (debounceRef.current) clearTimeout(debounceRef.current)
    debounceRef.current = setTimeout(() => onUpdate(stateKey, val), 300)
  }, [stateKey, onUpdate])

  return (
    <div className="ep-section editor-section">
      <div className="ep-section-header">
        <span className="ep-section-num">0{sectionIndex}</span>
        <span className="ep-section-title">{label}</span>
        <div className="ep-section-line" />
      </div>
      <div className="ep-field">
        <div className="ep-label-row">
          <label className="ep-label">{label}</label>
        </div>
        <div style={{ position: 'relative' }}>
          <textarea
            className="ep-textarea"
            placeholder={placeholder || 'Type here...'}
            value={localValue}
            onChange={handleChange}
            onFocus={() => onActiveItem?.(stateKey, 0, true)}
            maxLength={maxLength}
            style={{ minHeight: '200px', paddingBottom: maxLength ? '28px' : '12px' }}
            data-lenis-prevent="true"
          />
          {maxLength && (
            <span style={{
              position: 'absolute',
              right: '12px',
              bottom: '12px',
              fontSize: '10px',
              color: 'rgba(255, 255, 255, 0.35)',
              fontFamily: 'monospace',
              pointerEvents: 'none'
            }}>
              {localValue.length}/{maxLength}
            </span>
          )}
        </div>
      </div>
    </div>
  )
}

// ── SUB-COMPONENT: TEXT FIELD ───────────────────────────────────────────────
function TextField({ field, customization, onUpdate, sectionIndex, onActiveItem }) {
  const { label, placeholder, stateKey, maxLength } = field
  const externalValue = customization[stateKey] || ''

  const [localValue, setLocalValue] = useState(externalValue)
  const debounceRef = useRef(null)

  useEffect(() => {
    setLocalValue(externalValue)
  }, [stateKey, customization[stateKey] === '' ? '' : undefined])

  const handleChange = useCallback((e) => {
    const val = e.target.value
    setLocalValue(val)
    if (debounceRef.current) clearTimeout(debounceRef.current)
    debounceRef.current = setTimeout(() => onUpdate(stateKey, val), 300)
  }, [stateKey, onUpdate])

  return (
    <div className="ep-section editor-section">
      <div className="ep-section-header">
        <span className="ep-section-num">0{sectionIndex}</span>
        <span className="ep-section-title">{label}</span>
        <div className="ep-section-line" />
      </div>
      <div className="ep-field">
        <label className="ep-label">{label}</label>
        <div style={{ position: 'relative' }}>
          <input
            type="text"
            className="ep-input"
            placeholder={placeholder || 'Enter text...'}
            value={localValue}
            onChange={handleChange}
            onFocus={() => onActiveItem?.(stateKey, 0, true)}
            maxLength={maxLength}
            style={{ paddingRight: maxLength ? '55px' : '12px' }}
          />
          {maxLength && (
            <span style={{
              position: 'absolute',
              right: '12px',
              top: '50%',
              transform: 'translateY(-50%)',
              fontSize: '9px',
              color: 'rgba(255, 255, 255, 0.35)',
              fontFamily: 'monospace',
              pointerEvents: 'none'
            }}>
              {localValue.length}/{maxLength}
            </span>
          )}
        </div>
      </div>
    </div>
  )
}

// ── SUB-COMPONENT: TEXT LIST FIELD ──────────────────────────────────────────
function TextListItem({ value, index, onUpdate, onFocus, maxLength }) {
  const [localValue, setLocalValue] = useState(value || '')
  const debounceRef = useRef(null)

  useEffect(() => {
    setLocalValue(value || '')
  }, [value])

  const handleChange = useCallback((e) => {
    const val = e.target.value
    setLocalValue(val)
    if (debounceRef.current) clearTimeout(debounceRef.current)
    debounceRef.current = setTimeout(() => onUpdate(index, val), 300)
  }, [index, onUpdate])

  return (
    <div style={{ position: 'relative' }}>
      <input
        type="text"
        className="ep-input"
        placeholder={`Enter text for item ${index + 1}...`}
        value={localValue}
        onChange={handleChange}
        onFocus={() => onFocus(true)}
        onBlur={() => onFocus(false)}
        maxLength={maxLength}
        style={{ paddingRight: maxLength ? '55px' : '12px' }}
      />
      {maxLength && (
        <span style={{
          position: 'absolute',
          right: '12px',
          top: '50%',
          transform: 'translateY(-50%)',
          fontSize: '9px',
          color: 'rgba(255, 255, 255, 0.35)',
          fontFamily: 'monospace',
          pointerEvents: 'none'
        }}>
          {localValue.length}/{maxLength}
        </span>
      )}
    </div>
  )
}

function TextListField({ field, customization, onUpdate, sectionIndex, onActiveItem }) {
  const { label, count, stateKey, description } = field
  const values = customization[stateKey] || Array(count).fill('')
  
  // Keep a synchronous ref of the latest values to prevent stale state from debounced rapid typing
  const latestValues = useRef(values)
  useEffect(() => {
    latestValues.current = values
  }, [values])

  const handleItemUpdate = useCallback((index, val) => {
    const newValues = [...latestValues.current]
    newValues[index] = val
    latestValues.current = newValues
    onUpdate(stateKey, newValues)
  }, [stateKey, onUpdate])

  return (
    <div className="ep-section editor-section">
      <div className="ep-section-header">
        <span className="ep-section-num">0{sectionIndex}</span>
        <span className="ep-section-title">{label}</span>
        <div className="ep-section-line" />
      </div>
      {description && (
        <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.4)', marginBottom: '16px', lineHeight: 1.5 }}>
          {description}
        </p>
      )}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {Array.from({ length: count }).map((_, i) => (
          <div key={i} data-tour={`field-${stateKey}-${i}`} className="ep-field" style={{ margin: 0 }}>
            <label className="ep-label" style={{ fontSize: '10px', marginBottom: '4px', opacity: 0.6 }}>Item {i + 1}</label>
            <TextListItem 
              value={values[i]} 
              index={i} 
              onUpdate={handleItemUpdate} 
              onFocus={(isFocus = true) => onActiveItem?.(stateKey, i, isFocus)} 
              maxLength={field.maxLength}
            />
          </div>
        ))}
      </div>
    </div>
  )
}

// ── SUB-COMPONENT: TEXT GROUP FIELD ───────────────────────────────────────────
function TextGroupField({ field, customization, onUpdate, sectionIndex, onActiveItem }) {
  const { label, description, fields } = field
  
  return (
    <div className="ep-section editor-section">
      <div className="ep-section-header">
        <span className="ep-section-num">0{sectionIndex}</span>
        <span className="ep-section-title">{label}</span>
        <div className="ep-section-line" />
      </div>
      {description && (
        <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.4)', marginBottom: '16px', lineHeight: 1.5 }}>
          {description}
        </p>
      )}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {fields.map((subField, i) => {
           // We need an inline component pattern or we can just use the TextField logic here inline for brevity
           // To avoid React hook rules issues inside map, we create an inner component or just bind
           return (
             <div key={i} data-tour={`field-${subField.stateKey}`} className="ep-field" style={{ margin: 0 }}>
               <label className="ep-label" style={{ fontSize: '10px', marginBottom: '6px', opacity: 0.8 }}>{subField.label}</label>
               <TextListItem 
                 value={customization[subField.stateKey] || ''} 
                 index={i}
                 onUpdate={(_, val) => onUpdate(subField.stateKey, val)} 
                 onFocus={(isFocus = true) => onActiveItem?.(subField.stateKey, undefined, isFocus)} 
                 maxLength={subField.maxLength}
               />
             </div>
           )
        })}
      </div>
    </div>
  )
}

// ── SUB-COMPONENT: SELECT FIELD ───────────────────────────────────────────────
function SelectField({ field, customization, onUpdate, sectionIndex, onActiveItem }) {
  const { label, options, stateKey } = field
  const value = customization[stateKey] || (options && options.length > 0 ? options[0].value : '')
  const [isOpen, setIsOpen] = useState(false)
  
  const selectedOption = options?.find(o => o.value === value) || options?.[0]

  return (
    <div className="ep-section editor-section">
      <div className="ep-section-header">
        <span className="ep-section-num">0{sectionIndex}</span>
        <span className="ep-section-title">{label}</span>
        <div className="ep-section-line" />
      </div>
      <div className="ep-field">
        <label className="ep-label">{label}</label>
        <div className="ep-input-wrap" style={{ position: 'relative' }}>
          <button
            type="button"
            className={`ep-input ${isOpen ? 'focus' : ''}`}
            onClick={() => {
              setIsOpen(!isOpen);
              onActiveItem?.(stateKey, 0, true);
            }}
            onFocus={() => onActiveItem?.(stateKey, 0, true)}
            onBlur={() => {
                setTimeout(() => setIsOpen(false), 200);
                onActiveItem?.(stateKey, 0, false);
            }}
            style={{ 
              width: '100%', 
              textAlign: 'left', 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center', 
              cursor: 'pointer',
              borderColor: isOpen ? 'var(--ep-accent)' : 'rgba(255, 255, 255, 0.12)',
              background: isOpen ? 'rgba(255, 45, 85, 0.04)' : 'rgba(255, 255, 255, 0.04)',
              boxShadow: isOpen ? '0 0 0 3px var(--ep-accent-glow), 0 4px 16px rgba(0,0,0,0.3)' : 'none'
            }}
          >
            <span style={{ color: value ? '#f5f5f7' : 'rgba(255, 255, 255, 0.25)' }}>
              {selectedOption?.label || 'Select...'}
            </span>
            <div style={{ color: 'rgba(255,255,255,0.4)', transition: 'transform 0.2s', transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m6 9 6 6 6-6"/></svg>
            </div>
          </button>
          
          {isOpen && (
            <div style={{
              position: 'absolute',
              top: 'calc(100% + 8px)',
              left: 0,
              right: 0,
              background: '#1a1a1f',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              borderRadius: '12px',
              overflow: 'hidden',
              zIndex: 100,
              boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
              display: 'flex',
              flexDirection: 'column',
              padding: '6px'
            }}>
              {options?.map((opt, i) => (
                <div
                  key={i}
                  onMouseDown={(e) => {
                    e.preventDefault(); // Prevent blur
                    onUpdate(stateKey, opt.value);
                    setIsOpen(false);
                  }}
                  style={{
                    padding: '12px 16px',
                    cursor: 'pointer',
                    borderRadius: '8px',
                    background: value === opt.value ? 'rgba(255, 61, 106, 0.1)' : 'transparent',
                    color: value === opt.value ? '#ff3d6a' : 'rgba(255, 255, 255, 0.8)',
                    fontSize: '14px',
                    fontFamily: "'Outfit', sans-serif",
                    transition: 'all 0.2s'
                  }}
                  onMouseEnter={(e) => {
                    if (value !== opt.value) {
                      e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
                      e.currentTarget.style.color = '#fff';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (value !== opt.value) {
                      e.currentTarget.style.background = 'transparent';
                      e.currentTarget.style.color = 'rgba(255, 255, 255, 0.8)';
                    }
                  }}
                >
                  {opt.label}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

// ── SUB-COMPONENT: IMAGE ADJUST MODAL ─────────────────────────────────────
function ImageAdjustModal({ src, initialAdjust, onSave, onClose, cropShape }) {
  const [scale, setScale] = useState(initialAdjust?.scale ?? 1);
  const [x, setX]         = useState(initialAdjust?.x ?? 50);
  const [y, setY]         = useState(initialAdjust?.y ?? 30);
  const containerRef  = useRef(null);
  const dragging      = useRef(false);
  const lastPos       = useRef({ x: 0, y: 0 });
  const lastTouchDist = useRef(null);
  const lastTouchPos  = useRef(null);

  const clamp = (v, min, max) => Math.max(min, Math.min(max, v));

  const handleMouseDown = (e) => {
    dragging.current = true;
    lastPos.current = { x: e.clientX, y: e.clientY };
  };
  const handleMouseMove = (e) => {
    if (!dragging.current || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const dx = (e.clientX - lastPos.current.x) / rect.width  * 100;
    const dy = (e.clientY - lastPos.current.y) / rect.height * 100;
    lastPos.current = { x: e.clientX, y: e.clientY };
    setX(p => clamp(p - dx, 0, 100));
    setY(p => clamp(p - dy, 0, 100));
  };
  const stopDrag = () => { dragging.current = false; };

  const handleWheel = (e) => {
    e.preventDefault();
    setScale(p => clamp(p - e.deltaY * 0.002, 0.5, 4));
  };

  const handleTouchStart = (e) => {
    if (e.touches.length === 1) {
      lastTouchPos.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    } else if (e.touches.length === 2) {
      lastTouchDist.current = Math.hypot(
        e.touches[0].clientX - e.touches[1].clientX,
        e.touches[0].clientY - e.touches[1].clientY
      );
    }
  };
  const handleTouchMove = (e) => {
    e.preventDefault();
    if (e.touches.length === 1 && lastTouchPos.current && containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const dx = (e.touches[0].clientX - lastTouchPos.current.x) / rect.width  * 100;
      const dy = (e.touches[0].clientY - lastTouchPos.current.y) / rect.height * 100;
      lastTouchPos.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      setX(p => clamp(p - dx, 0, 100));
      setY(p => clamp(p - dy, 0, 100));
    } else if (e.touches.length === 2 && lastTouchDist.current !== null) {
      const dist = Math.hypot(
        e.touches[0].clientX - e.touches[1].clientX,
        e.touches[0].clientY - e.touches[1].clientY
      );
      setScale(p => clamp(p + (dist - lastTouchDist.current) * 0.005, 0.5, 4));
      lastTouchDist.current = dist;
    }
  };
  const handleTouchEnd = () => { lastTouchDist.current = null; lastTouchPos.current = null; };

  // Prevent body scroll while modal is open
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  const btnBase = {
    flex: 1, padding: '10px 14px', borderRadius: '8px', cursor: 'pointer',
    fontSize: '12px', fontWeight: 600, border: 'none'
  };

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 99999,
      background: 'rgba(0,0,0,0.9)', backdropFilter: 'blur(12px)',
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      justifyContent: 'center', gap: '16px', padding: '20px'
    }}>
      {/* Title */}
      <div style={{ textAlign: 'center' }}>
        <p style={{ color: 'white', fontWeight: 700, fontSize: '15px', margin: 0, fontFamily: 'Outfit' }}>Adjust Photo</p>
        <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '11px', margin: '4px 0 0', fontFamily: 'monospace' }}>
          Drag to reposition · Scroll or pinch to zoom
        </p>
      </div>

      {/* Preview box */}
      <div
        ref={containerRef}
        style={{
          width: cropShape === 'round' || cropShape === 'circle' ? '260px' : '100%',
          maxWidth: cropShape === 'round' || cropShape === 'circle' ? '260px' : '360px',
          height: cropShape === 'round' || cropShape === 'circle' ? '260px' : '240px',
          borderRadius: cropShape === 'round' || cropShape === 'circle' ? '50%' : '12px',
          overflow: 'hidden', position: 'relative',
          border: '1.5px solid rgba(236,72,153,0.5)',
          cursor: dragging.current ? 'grabbing' : 'grab',
          userSelect: 'none', background: '#111', flexShrink: 0
        }}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={stopDrag}
        onMouseLeave={stopDrag}
        onWheel={handleWheel}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <img
          src={src}
          draggable={false}
          style={{
            width: '100%', height: '100%',
            objectFit: 'cover',
            objectPosition: `${x}% ${y}%`,
            transform: `scale(${scale})`,
            transformOrigin: 'center',
            pointerEvents: 'none', userSelect: 'none',
            transition: 'none'
          }}
        />
        {/* Grid overlay */}
        <div style={{
          position: 'absolute', inset: 0, pointerEvents: 'none',
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)',
          backgroundSize: '33% 33%'
        }} />
        {/* Center crosshair */}
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none' }}>
          <div style={{ width: '20px', height: '1px', background: 'rgba(255,255,255,0.2)' }} />
          <div style={{ position: 'absolute', width: '1px', height: '20px', background: 'rgba(255,255,255,0.2)' }} />
        </div>
      </div>

      {/* Zoom slider */}
      <div style={{ width: '100%', maxWidth: '360px', display: 'flex', alignItems: 'center', gap: '10px' }}>
        <span style={{ fontSize: '13px', minWidth: '18px' }}>🔍</span>
        <input
          type="range" min="0.5" max="4" step="0.01"
          value={scale}
          onChange={e => setScale(parseFloat(e.target.value))}
          style={{ flex: 1, accentColor: '#ec4899', height: '4px' }}
        />
        <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.5)', minWidth: '38px', fontFamily: 'monospace' }}>
          {Math.round(scale * 100)}%
        </span>
      </div>

      {/* Action buttons */}
      <div style={{ display: 'flex', gap: '8px', width: '100%', maxWidth: '360px' }}>
        <button onClick={() => { setScale(1); setX(50); setY(30); }}
          style={{ ...btnBase, flex: 1, background: 'rgba(255,255,255,0.06)', color: 'rgba(255,255,255,0.7)' }}>
          ↺ Reset
        </button>
        <button onClick={onClose}
          style={{ ...btnBase, flex: 1, background: 'rgba(255,255,255,0.06)', color: 'rgba(255,255,255,0.7)' }}>
          Cancel
        </button>
        <button onClick={() => onSave({ scale, x, y })}
          style={{ ...btnBase, flex: 2, background: 'linear-gradient(135deg,#ec4899,#8b5cf6)', color: 'white' }}>
          ✓ Apply
        </button>
      </div>
    </div>
  );
}

// ── SUB-COMPONENT: GROUPED ARRAY FIELDS ────────────────────────────────────
function GroupedImageUploader({ value, onUpdate, onFocus, adjustData, onAdjustUpdate, subField }) {
  const [showAdjuster, setShowAdjuster] = useState(false);
  const hiddenFileInput = useRef(null);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => { onUpdate(ev.target.result); };
    reader.readAsDataURL(file);
  };

  const triggerUpload = () => {
    onFocus?.(true);
    hiddenFileInput.current?.click();
  };

  return (
    <div style={{ position: 'relative' }}>
      {showAdjuster && (
        <ImageAdjustModal
          src={value}
          initialAdjust={adjustData}
          onSave={(adj) => { onAdjustUpdate?.(adj); setShowAdjuster(false); }}
          onClose={() => setShowAdjuster(false)}
          cropShape={subField?.cropShape}
        />
      )}
      <input
        ref={hiddenFileInput}
        type="file"
        accept="image/*"
        style={{ display: 'none' }}
        onChange={handleImageUpload}
        onBlur={() => onFocus?.(false)}
      />
      {value ? (
        <div style={{ position: 'relative', borderRadius: '12px', overflow: 'hidden', border: '1px solid rgba(236,72,153,0.4)', width: '100%' }}>
          {/* Image preview with current adjustments applied */}
          <div style={{ height: '160px', overflow: 'hidden', position: 'relative', background: '#111' }}>
            <img
              src={value}
              alt="uploaded"
              style={{
                width: '100%', height: '100%', objectFit: 'cover',
                objectPosition: adjustData ? `${adjustData.x}% ${adjustData.y}%` : '50% 30%',
                transform: adjustData ? `scale(${adjustData.scale})` : 'none',
                transformOrigin: 'center',
              }}
              onClick={() => onFocus?.(true)}
            />
          </div>
          {/* Controls row */}
          <div style={{ display: 'flex', gap: '0', background: 'rgba(0,0,0,0.6)' }}>
            <button
              onClick={(e) => { e.stopPropagation(); onFocus?.(true); setShowAdjuster(true); }}
              style={{
                flex: 1, padding: '6px 0', background: 'transparent',
                border: 'none', borderRight: '1px solid rgba(255,255,255,0.08)',
                color: 'rgba(255,255,255,0.75)', cursor: 'pointer', fontSize: '11px',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px'
              }}
            >
              <span>✦</span> Adjust
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); onFocus?.(true); hiddenFileInput.current?.click(); }}
              style={{
                flex: 1, padding: '6px 0', background: 'transparent',
                border: 'none', borderRight: '1px solid rgba(255,255,255,0.08)',
                color: 'rgba(255,255,255,0.75)', cursor: 'pointer', fontSize: '11px',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px'
              }}
            >
              ↑ Change
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); onFocus?.(true); onUpdate(''); onAdjustUpdate?.(null); }}
              style={{
                flex: 1, padding: '6px 0', background: 'transparent',
                border: 'none',
                color: 'rgba(255,100,100,0.85)', cursor: 'pointer', fontSize: '11px',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px'
              }}
            >
              × Remove
            </button>
          </div>
        </div>
      ) : (
        <button
          onClick={triggerUpload}
          style={{
            width: '100%', height: '160px', borderRadius: '12px',
            border: '1.5px dashed rgba(236,72,153,0.35)',
            background: 'rgba(236,72,153,0.05)', cursor: 'pointer',
            color: 'rgba(255,255,255,0.4)', display: 'flex', flexDirection: 'column',
            alignItems: 'center', justifyContent: 'center', fontSize: '12px'
          }}
        >
          <span>📷 Add Photo</span>
        </button>
      )}
    </div>
  )
}

function GroupedTextInput({ value, placeholder, onUpdate, onFocus, maxLength }) {
  const [localValue, setLocalValue] = useState(value || '');
  const debounceRef = useRef(null);

  useEffect(() => {
    setLocalValue(value || '');
  }, [value]);

  const handleChange = (e) => {
    const val = e.target.value;
    setLocalValue(val);
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => onUpdate(val), 300);
  };

  return (
    <div style={{ position: 'relative' }}>
      <input
        type="text"
        className="ep-input"
        placeholder={placeholder || 'Enter text...'}
        value={localValue}
        onChange={handleChange}
        onFocus={() => onFocus(true)}
        onBlur={() => onFocus(false)}
        maxLength={maxLength}
        style={{ paddingRight: maxLength ? '55px' : '12px' }}
      />
      {maxLength && (
        <span style={{
          position: 'absolute',
          right: '12px',
          top: '50%',
          transform: 'translateY(-50%)',
          fontSize: '9px',
          color: 'rgba(255, 255, 255, 0.35)',
          fontFamily: 'monospace',
          pointerEvents: 'none'
        }}>
          {localValue.length}/{maxLength}
        </span>
      )}
    </div>
  );
}

function GroupedTextAreaInput({ value, placeholder, onUpdate, onFocus, maxLength }) {
  const [localValue, setLocalValue] = useState(value || '');
  const debounceRef = useRef(null);

  useEffect(() => {
    setLocalValue(value || '');
  }, [value]);

  const handleChange = (e) => {
    const val = e.target.value;
    setLocalValue(val);
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => onUpdate(val), 300);
  };

  return (
    <div style={{ position: 'relative' }}>
      <textarea
        className="ep-textarea"
        placeholder={placeholder || 'Enter text...'}
        value={localValue}
        onChange={handleChange}
        onFocus={() => onFocus(true)}
        onBlur={() => onFocus(false)}
        maxLength={maxLength}
        style={{ minHeight: '80px', paddingBottom: maxLength ? '24px' : '12px' }}
        data-lenis-prevent="true"
      />
      {maxLength && (
        <span style={{
          position: 'absolute',
          right: '12px',
          bottom: '8px',
          fontSize: '9px',
          color: 'rgba(255, 255, 255, 0.35)',
          fontFamily: 'monospace',
          pointerEvents: 'none'
        }}>
          {localValue.length}/{maxLength}
        </span>
      )}
    </div>
  );
}

function GroupedArrayField({ field, customization, onUpdate, sectionIndex, onActiveItem, onCompletionChange, onPreviousStep, saveStatus }) {
  const { label, count, fields, description } = field;
  const [currentIndex, setCurrentIndex] = useState(0);

  const saveStatusRef = useRef(saveStatus);
  useEffect(() => {
    saveStatusRef.current = saveStatus;
  }, [saveStatus]);

  useEffect(() => {
    if (onCompletionChange) {
      onCompletionChange(currentIndex === count - 1);
    }
  }, [currentIndex, count, onCompletionChange]);

  useEffect(() => {
    if (saveStatusRef.current !== 'saved') {
      if (fields && fields.length > 0) {
        onActiveItem?.(fields[0].stateKey, currentIndex, false);
      }
    }
    const scrollContainer = document.querySelector('.editor-panel-scroll');
    if (scrollContainer) {
      scrollContainer.scrollTop = 0;
    }
  }, [currentIndex, fields, onActiveItem]);

  return (
    <div className="ep-section editor-section" style={{ border: 'none', background: 'transparent', padding: 0 }}>
      <div className="ep-section-header">
        <span className="ep-section-num">0{sectionIndex}</span>
        <span className="ep-section-title">{label}</span>
        <div className="ep-section-line" />
      </div>
      {description && (
        <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.4)', marginBottom: '16px', lineHeight: 1.5 }}>
          {description}
        </p>
      )}
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        <div 
          style={{ 
            background: 'rgba(255,255,255,0.02)', 
            border: '1px solid rgba(255,255,255,0.05)', 
            borderRadius: '16px', 
            padding: '24px',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px'
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h4 style={{ margin: 0, fontSize: '14px', color: 'var(--ep-accent)', fontFamily: 'Outfit' }}>
              Moment {currentIndex + 1}
            </h4>
            <span style={{ fontSize: '12px', color: 'rgba(255,255,255,0.5)', fontFamily: 'monospace' }}>
              {currentIndex + 1} / {count}
            </span>
          </div>
          
          {fields.map(subField => {
            if (subField.showOnlyOnIndex !== undefined && subField.showOnlyOnIndex !== currentIndex) {
              return null;
            }

            const { type, label: subLabel, stateKey: subKey, placeholder, isScalar } = subField;
            
            const values = customization[subKey] || (isScalar ? '' : Array(count).fill(''));
            const val = isScalar ? values : values[currentIndex];

            const handleUpdate = (newVal) => {
              if (isScalar) {
                onUpdate(subKey, newVal);
              } else {
                const newValues = [...values];
                newValues[currentIndex] = newVal;
                onUpdate(subKey, newValues);
              }
            };

            if (type === 'image') {
              // Compute parallel adjustments key: e.g. timelineImages -> timelineImageStyles
              const adjustKey = subKey + 'Styles';
              const adjustValues = customization[adjustKey] || Array(count).fill(null);
              const adjustData = adjustValues[currentIndex] || null;

              const handleAdjustUpdate = (newAdj) => {
                const newAdjValues = [...adjustValues];
                newAdjValues[currentIndex] = newAdj;
                onUpdate(adjustKey, newAdjValues);
              };

              return (
                <div key={subKey} data-tour={`field-${subKey}`} className="ep-field" style={{ margin: 0 }}>
                  <label className="ep-label">{subLabel}</label>
                  <GroupedImageUploader
                    value={val}
                    onUpdate={handleUpdate}
                    onFocus={(isFocus = true) => onActiveItem?.(subKey, currentIndex, isFocus)}
                    adjustData={adjustData}
                    onAdjustUpdate={handleAdjustUpdate}
                    subField={subField}
                  />
                </div>
              )
            }

            if (type === 'text') {
              return (
                <div key={subKey} data-tour={`field-${subKey}`} className="ep-field" style={{ margin: 0 }}>
                  <label className="ep-label">{subLabel}</label>
                  <GroupedTextInput 
                    value={val}
                    placeholder={placeholder}
                    onUpdate={handleUpdate}
                    onFocus={(isFocus = true) => onActiveItem?.(subKey, currentIndex, isFocus)}
                    maxLength={subField.maxLength}
                  />
                </div>
              )
            }

            if (type === 'textarea') {
              return (
                <div key={subKey} data-tour={`field-${subKey}`} className="ep-field" style={{ margin: 0 }}>
                  <label className="ep-label">{subLabel}</label>
                  <GroupedTextAreaInput
                    value={val}
                    placeholder={placeholder}
                    onUpdate={handleUpdate}
                    onFocus={(isFocus = true) => onActiveItem?.(subKey, currentIndex, isFocus)}
                    maxLength={subField.maxLength}
                  />
                </div>
              )
            }

            return null;
          })}

          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '8px' }}>
            <button 
              onClick={() => {
                if (currentIndex === 0) {
                  onPreviousStep?.();
                } else {
                  setCurrentIndex(prev => Math.max(0, prev - 1));
                }
              }}
              disabled={currentIndex === 0 && !onPreviousStep}
              style={{
                padding: '8px 16px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.1)', 
                background: 'transparent', color: (currentIndex === 0 && !onPreviousStep) ? 'rgba(255,255,255,0.2)' : 'white',
                cursor: (currentIndex === 0 && !onPreviousStep) ? 'not-allowed' : 'pointer', fontSize: '12px'
              }}
            >
              {currentIndex === 0 && onPreviousStep ? 'Previous Step' : 'Previous'}
            </button>

            {currentIndex < count - 1 ? (
              <button 
                onClick={() => setCurrentIndex(prev => Math.min(count - 1, prev + 1))}
                data-tour="next-moment"
                style={{
                  padding: '8px 16px', borderRadius: '8px', border: 'none', 
                  background: 'rgba(236,72,153,0.15)', color: '#f472b6', fontWeight: 600,
                  cursor: 'pointer', fontSize: '12px', transition: 'all 0.2s'
                }}
                onMouseEnter={(e) => { e.target.style.background = 'rgba(236,72,153,0.25)' }}
                onMouseLeave={(e) => { e.target.style.background = 'rgba(236,72,153,0.15)' }}
              >
                Next Moment
              </button>
            ) : (
              <div style={{ padding: '8px 16px', color: 'rgba(255,255,255,0.4)', fontSize: '12px' }}>
                All moments completed
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

// ── MAIN EXPORT — DYNAMIC FORM BUILDER ────────────────────────────────────────
export default function DynamicFormBuilder({ 
  template, 
  customization = {}, 
  onUpdate, 
  onSave, 
  onShare, 
  saveStatus, 
  setSaveStatus, 
  currentMomentStatus, 
  selectedIntroId, 
  setSelectedIntroId, 
  currentUser, 
  onActiveFieldChange,
  isSidebarCollapsed,
  onEditClick,
  onCollapseClick,
  momentTitle,
  setMomentTitle
}) {
  const [currentStep, setCurrentStep] = useState(1)
  const [isStepContentComplete, setIsStepContentComplete] = useState(true)
  const [showNextError, setShowNextError] = useState(false)
  const scrollRef = useRef(null)

  // No inline tour states needed (delegated to OnboardingTour)

  // Reset step to 1 if template changes
  useEffect(() => {
    setCurrentStep(1)
  }, [template?.id])

  // Reset completion state when changing steps
  useEffect(() => {
    setIsStepContentComplete(true)
    if (scrollRef.current) {
      scrollRef.current.scrollTop = 0;
    }
  }, [currentStep])

  if (!customization) {
    return <div className="editor-panel p-8 text-white/40 font-mono text-xs uppercase tracking-widest">Initialising...</div>
  }

  const handleSave = async () => {
    if (!momentTitle || !momentTitle.trim()) {
      setShowNextError(true)
      return
    }
    await onSave()
  }

  const handleIntroSelect = (id) => {
    if (id !== selectedIntroId) {
      setSelectedIntroId(id)
      if (saveStatus === 'saved') {
        setSaveStatus('idle')
      }
    }
  }

  // Fallback to empty schema if none exists
  const schema = template?.schema || []

  // Extract Font Theme field and content fields
  const fontThemeField = schema.find(field => field.stateKey === 'selectedFontSet')
  const templateContentFields = useMemo(() => schema.filter(field => field.stateKey !== 'selectedFontSet'), [schema])
  const totalSteps = template?.steps ? template.steps.length : 1 + templateContentFields.length

  // Notify parent of active field change on step change
  useEffect(() => {
    // If the user just saved the draft, they are in review mode.
    // Changing steps in the sidebar should NOT interrupt the preview's normal playback.
    // It will only jump if they explicitly focus a field (via onFocus) or make an edit.
    if (saveStatus === 'saved') return;

    if (template?.steps) {
      if (currentStep === 1) {
        onActiveFieldChange?.('selectedFontSet', 0, false);
      } else {
        const stepConfig = template.steps[currentStep - 1];
        if (stepConfig && stepConfig.fields && stepConfig.fields.length > 0) {
          const fieldId = stepConfig.fields[0];
          const fieldSchema = schema.find(f => f.id === fieldId);
          if (fieldSchema) {
            if (fieldSchema.stateKey) {
              onActiveFieldChange?.(fieldSchema.stateKey, 0, false);
            } else if (fieldSchema.fields && fieldSchema.fields.length > 0 && fieldSchema.fields[0].stateKey) {
              onActiveFieldChange?.(fieldSchema.fields[0].stateKey, 0, false);
            } else {
              onActiveFieldChange?.(fieldId, 0, false);
            }
          } else {
            onActiveFieldChange?.(fieldId, 0, false);
          }
        }
      }
    } else {
      if (currentStep === 1) {
        onActiveFieldChange?.('selectedFontSet', 0, false);
      } else {
        const field = templateContentFields[currentStep - 2];
        if (field) {
          onActiveFieldChange?.(field.stateKey, 0, false);
        }
      }
    }
  }, [currentStep, template, templateContentFields, onActiveFieldChange]);

  return (
    <div 
      className={`editor-panel ${isSidebarCollapsed ? 'collapsed' : ''}`} 
      onClick={isSidebarCollapsed ? onEditClick : undefined}
    >
      {isSidebarCollapsed && (
        <div className="absolute inset-0 flex flex-col items-center justify-between py-6 cursor-pointer bg-transparent transition-colors hover:bg-white/5 z-50 group">
          <div className="flex flex-col items-center">
            <div className="flex flex-col items-center gap-4 text-white/50 group-hover:text-pink-500 transition-colors mt-4">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
            </div>
            <button className="text-pink-500 font-bold rotate-[-90deg] whitespace-nowrap mt-32 tracking-[0.2em] uppercase text-xs flex items-center gap-2 pointer-events-none">
              Edit Template
            </button>
          </div>
          
          {(saveStatus === 'saved' || saveStatus === 'sharing') && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onShare();
              }}
              disabled={saveStatus !== 'saved' && saveStatus !== 'sharing'}
              className="p-3 mb-2 rounded-full bg-pink-500 text-white hover:bg-pink-600 transition-colors flex items-center justify-center shadow-[0_0_15px_rgba(236,72,153,0.3)] hover:shadow-[0_0_20px_rgba(236,72,153,0.5)] z-60"
              title="Share Moment"
            >
              {saveStatus === 'sharing' ? (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ animation: 'spin 1s linear infinite' }}><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>
              ) : (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><polyline points="16 6 12 2 8 6"/><line x1="12" y1="2" x2="12" y2="15"/></svg>
              )}
            </button>
          )}
        </div>
      )}

      <div className="editor-panel-scroll" data-lenis-prevent="true" ref={scrollRef}>

        {/* ── MOMENT TITLE (Replaces Template Header) ── */}
        <div className="ep-section editor-section" style={{ border: 'none', padding: 0, marginBottom: '20px' }} data-tour="moment-name">
          <div className="ep-section-header flex justify-between items-center" style={{ marginBottom: '20px' }}>
            <div className="flex items-center gap-2.5 flex-1">
              <span className="ep-section-title">
                MOMENT NAME <span style={{ color: '#ef4444' }}>*</span>
              </span>
              <div className="ep-section-line" />
            </div>
            {onCollapseClick && (
              <button
                onClick={onCollapseClick}
                className="hidden md:block p-2 ml-4 rounded-lg bg-white/5 hover:bg-white/10 text-white/50 hover:text-white transition-colors"
                title="Collapse Sidebar"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="15 18 9 12 15 6"></polyline></svg>
              </button>
            )}
          </div>
          <div className="ep-field" style={{ margin: 0 }}>
            <input
              type="text"
              value={momentTitle || ''}
              onChange={(e) => {
                const val = e.target.value;
                setMomentTitle(val);
                if (val.trim()) {
                  setShowNextError(false);
                }
                if (saveStatus === 'saved') {
                  setSaveStatus('idle');
                }
              }}
              className={`w-full bg-white/5 border ${!momentTitle?.trim() ? 'border-red-500/50 focus:border-red-500' : 'border-white/10 focus:border-pink-500'} rounded-xl px-4 py-3 text-white text-sm focus:outline-none transition-all`}
              placeholder={`e.g. ${template?.title || 'My Moment'}`}
              maxLength={50}
              required
            />
            {!momentTitle?.trim() && (
              <p style={{ color: '#f87171', fontSize: '10px', marginTop: '6px', fontWeight: '500' }}>
                Moment Name is required to save or share.
              </p>
            )}
          </div>
        </div>

        <div className="ep-divider" style={{ marginBottom: '24px' }} />

        {/* ── SEGMENTED PROGRESS INDICATOR ── */}
        <div className="mb-6 select-none">
          <div className="flex justify-between items-center mb-2.5">
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-pink-500 font-bold">
              Step {currentStep} of {totalSteps}
            </span>
          </div>
          <div className="w-full h-1.5 flex gap-1.5">
            {Array.from({ length: totalSteps }).map((_, idx) => {
              const stepNum = idx + 1
              const isPassedOrActive = stepNum <= currentStep
              return (
                <button
                  key={idx}
                  onClick={() => setCurrentStep(stepNum)}
                  className={`flex-1 h-full rounded-full transition-all duration-300 border-0 outline-none cursor-pointer ${
                    isPassedOrActive
                      ? 'bg-gradient-to-r from-pink-500 to-purple-500 opacity-100 shadow-[0_0_8px_rgba(236,72,153,0.3)]'
                      : 'bg-white/10 hover:bg-white/20 opacity-60'
                  }`}
                  title={`Go to Step ${stepNum}`}
                />
              )
            })}
          </div>
        </div>

        {/* ── STEP 1: GENERAL SETTINGS ── */}
        {currentStep === 1 && (
          <div className="flex flex-col gap-0 animate-in fade-in slide-in-from-bottom-2 duration-300">
            {/* ── INTRO SELECTION ── */}
            <div data-tour="intro-select" className="w-full">
              <IntroSelectionField 
                  selectedIntroId={selectedIntroId} 
                  onSelect={handleIntroSelect} 
              />
            </div>

            {/* ── SENDER IDENTITY ── */}
            <div data-tour="sender-identity" className="w-full">
              <SenderNameField currentUser={currentUser} />
            </div>

            {/* ── FONT THEME ── */}
            {fontThemeField && (
              <div data-tour="font-theme" className="w-full">
                <SelectField 
                  field={fontThemeField}
                  customization={customization}
                  onUpdate={onUpdate}
                  sectionIndex={2}
                />
              </div>
            )}
          </div>
        )}

        {/* ── STEPS 2+: TEMPLATE CONTENT FIELDS ── */}
        {currentStep > 1 && (() => {
          let stepFields = [];
          if (template?.steps) {
            const stepConfig = template.steps[currentStep - 1];
            if (stepConfig && stepConfig.fields) {
              stepFields = stepConfig.fields
                .map(key => schema.find(f => f.stateKey === key || f.id === key))
                .filter(Boolean);
            }
          } else {
            const field = templateContentFields[currentStep - 2];
            if (field) {
              stepFields = [field];
            }
          }

          if (stepFields.length === 0) return null;

          return (
            <div className="flex flex-col gap-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
              {stepFields.map((field) => {
                const sectionIndex = currentStep;
                let fieldComponent = null;

                switch (field.type) {
                  case 'image-gallery':
                    fieldComponent = (
                      <ImageGalleryField 
                        key={field.id}
                        field={field} 
                        customization={customization} 
                        onUpdate={onUpdate} 
                        sectionIndex={sectionIndex} 
                        onActiveItem={onActiveFieldChange}
                      />
                    )
                    break
                  case 'textarea':
                    fieldComponent = (
                      <TextAreaField 
                        key={field.id}
                        field={field} 
                        customization={customization} 
                        onUpdate={onUpdate} 
                        sectionIndex={sectionIndex} 
                        onActiveItem={onActiveFieldChange}
                      />
                    )
                    break
                  case 'text':
                    fieldComponent = (
                      <TextField 
                        key={field.id}
                        field={field} 
                        customization={customization} 
                        onUpdate={onUpdate} 
                        sectionIndex={sectionIndex} 
                        onActiveItem={onActiveFieldChange}
                      />
                    )
                    break
                  case 'select':
                    fieldComponent = (
                      <SelectField 
                        key={field.id}
                        field={field} 
                        customization={customization} 
                        onUpdate={onUpdate} 
                        sectionIndex={sectionIndex} 
                        onActiveItem={onActiveFieldChange}
                      />
                    )
                    break
                  case 'text-list':
                    fieldComponent = (
                      <TextListField 
                        key={field.id}
                        field={field} 
                        customization={customization} 
                        onUpdate={onUpdate} 
                        sectionIndex={sectionIndex} 
                        onActiveItem={onActiveFieldChange}
                      />
                    )
                    break
                  case 'grouped-array':
                    fieldComponent = (
                      <GroupedArrayField 
                        key={field.id}
                        field={field} 
                        customization={customization} 
                        onUpdate={onUpdate} 
                        sectionIndex={sectionIndex} 
                        onActiveItem={onActiveFieldChange}
                        onCompletionChange={setIsStepContentComplete}
                        onPreviousStep={currentStep > 1 ? () => setCurrentStep(prev => Math.max(1, prev - 1)) : undefined}
                        saveStatus={saveStatus}
                      />
                    )
                    break
                  case 'text-group':
                    fieldComponent = (
                      <TextGroupField 
                        key={field.id}
                        field={field} 
                        customization={customization} 
                        onUpdate={onUpdate} 
                        sectionIndex={sectionIndex} 
                        onActiveItem={onActiveFieldChange}
                      />
                    )
                    break
                  default:
                    fieldComponent = (
                      <div key={field.id} style={{ color: 'red', padding: '10px' }}>
                        Unsupported field type: {field.type}
                      </div>
                    )
                }
                if (fieldComponent) {
                  const stateKey = field.stateKey || (field.fields && field.fields[0]?.stateKey);
                  return (
                    <div key={field.id} data-tour={`field-${stateKey}`} className="w-full">
                      {fieldComponent}
                    </div>
                  )
                }
                return null;
              })}
            </div>
          )
        })()}

        {/* ── STEP NAVIGATION BUTTONS (Next / Previous) ── */}
        <div className="mt-8 flex items-center justify-between gap-4 border-t border-white/5 pt-6">
          {currentStep > 1 ? (
            <button
              onClick={() => setCurrentStep(prev => Math.max(1, prev - 1))}
              className="flex-1 py-3 px-4 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-white text-xs font-mono uppercase tracking-wider transition-all flex items-center justify-center gap-2 outline-none cursor-pointer"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="15 18 9 12 15 6"/></svg>
              Previous
            </button>
          ) : (
            <div className="flex-1" /> // Spacer
          )}

          {currentStep < totalSteps ? (
            <button
              onClick={() => {
                if (isStepContentComplete) {
                  setCurrentStep(prev => Math.min(totalSteps, prev + 1))
                }
              }}
              data-tour="next-step"
              disabled={!isStepContentComplete}
              className={`flex-1 py-3 px-4 rounded-xl text-white text-xs font-mono uppercase tracking-wider transition-all flex items-center justify-center gap-2 font-bold shadow-lg outline-none cursor-pointer ${
                isStepContentComplete 
                  ? 'bg-pink-500 hover:bg-pink-600 shadow-pink-500/20' 
                  : 'bg-white/5 text-white/20 border border-white/5 cursor-not-allowed'
              }`}
            >
              Next
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="9 18 15 12 9 6"/></svg>
            </button>
          ) : (
            <div className="flex-1" /> // Spacer
          )}
        </div>

        {/* Onboarding Tour Popover */}
        <OnboardingTour
          templateId={template?.id}
          currentStep={currentStep}
          setCurrentStep={setCurrentStep}
          saveStatus={saveStatus}
          setSaveStatus={setSaveStatus}
          momentTitle={momentTitle}
          setMomentTitle={setMomentTitle}
          scrollRef={scrollRef}
          onActiveFieldChange={onActiveFieldChange}
        />

      </div>

      {/* ── STICKY ACTION BAR ── */}
      {currentStep === totalSteps && (
        <div className="ep-action-bar flex flex-col gap-2 animate-in fade-in slide-in-from-bottom-2 duration-300">
          {showNextError && (!momentTitle || !momentTitle.trim()) && (
            <div 
              className="text-center text-[11px] text-red-400 font-semibold mb-1"
              style={{ fontFamily: 'sans-serif', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px' }}
            >
              ⚠️ Please enter a Moment Name at the top first.
            </div>
          )}
          <div className="flex gap-2 w-full max-w-[320px] mx-auto md:max-w-none">
            <button
              onClick={handleSave}
              data-tour="save-btn"
              disabled={saveStatus === 'saving' || saveStatus === 'saved' || saveStatus === 'sharing'}
              className={`ep-save-btn flex-1 ${saveStatus === 'saved' || saveStatus === 'sharing' ? 'saved' : ''} ${(!momentTitle || !momentTitle.trim()) ? 'opacity-40 cursor-not-allowed' : ''}`}
            >
              {saveStatus === 'saved' || saveStatus === 'sharing' ? (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>
              ) : saveStatus === 'saving' ? (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ animation: 'spin 1s linear infinite' }}><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>
              ) : (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg>
              )}
              <span>
                {saveStatus === 'saved' || saveStatus === 'sharing' 
                  ? 'Saved' 
                  : saveStatus === 'saving' 
                  ? 'Saving...' 
                  : (currentMomentStatus === 'shared' ? 'Save Changes' : 'Save Draft')}
              </span>
            </button>

            <button
              onClick={onShare}
              data-tour="share-btn"
              disabled={saveStatus !== 'saved' && saveStatus !== 'sharing'}
              className={`ep-share-btn flex-1 ${saveStatus === 'saved' || saveStatus === 'sharing' ? 'active' : 'disabled'}`}
            >
              {saveStatus === 'sharing' ? (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ animation: 'spin 1s linear infinite' }}><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>
              ) : (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><polyline points="16 6 12 2 8 6"/><line x1="12" y1="2" x2="12" y2="15"/></svg>
              )}
              <span>{saveStatus === 'sharing' ? 'Sharing...' : 'Share'}</span>
            </button>
          </div>
        </div>
      )}    </div>
  )
}
