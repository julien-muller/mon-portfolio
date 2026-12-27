import { useEffect, useRef, useState } from 'react'
import { Maximize, Minimize, Pause, Play, Volume1, Volume2, VolumeX } from 'lucide-react'

import { cn } from '@/lib/utils'

/** Position du curseur de volume au départ : volontairement basse, le visiteur monte s'il le souhaite. */
const DEFAULT_LEVEL = 0.45
const SKIP = 5
const IDLE_DELAY = 2500

/** Le réglage du son est gardé d'une vidéo à l'autre pendant la visite. */
let savedLevel = DEFAULT_LEVEL

const clamp = (value, max) => Math.min(max, Math.max(0, value))

function formatTime(seconds) {
  const s = Math.floor(seconds || 0)
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
}

function ControlButton({ label, className, ...props }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      className={cn('flex size-9 shrink-0 items-center justify-center rounded-full transition-colors hover:bg-white/20 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none [&_svg]:size-5', className)}
      {...props}
    />
  )
}

function Slider({ value, max, className, ...props }) {
  const percent = max ? (value / max) * 100 : 0
  return (
    <input
      type="range"
      min={0}
      max={max || 1}
      step="any"
      value={value}
      className={cn('player-range', className)}
      style={{ '--fill': `${percent}%` }}
      {...props}
    />
  )
}

/**
 * Lecteur vidéo du site, avec les mêmes commandes partout.
 * Clavier : espace (lecture), ← → (5 s), M (son), F (plein écran).
 * `sound` : la vidéo a une piste audio, on affiche le volume.
 * Le format réel de la vidéo est exposé dans `--ratio`.
 */
export function VideoPlayer({ src, poster, title, sound = false, autoPlay = false, className }) {
  const container = useRef(null)
  const video = useRef(null)
  const idleTimer = useRef(0)
  const [playing, setPlaying] = useState(false)
  const [waiting, setWaiting] = useState(false)
  const [time, setTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [ratio, setRatio] = useState(16 / 9)
  const [level, setLevel] = useState(savedLevel)
  const [muted, setMuted] = useState(!sound)
  const [fullscreen, setFullscreen] = useState(false)
  const [idle, setIdle] = useState(false)

  const silent = muted || level === 0
  const VolumeIcon = silent ? VolumeX : level < 0.5 ? Volume1 : Volume2

  // l'oreille perçoit le volume de façon non linéaire : on élève au carré
  useEffect(() => {
    video.current.volume = level ** 2
    savedLevel = level
  }, [level])

  useEffect(() => {
    const onChange = () => setFullscreen(document.fullscreenElement === container.current)
    document.addEventListener('fullscreenchange', onChange)
    return () => {
      document.removeEventListener('fullscreenchange', onChange)
      clearTimeout(idleTimer.current)
    }
  }, [])

  const wake = () => {
    setIdle(false)
    clearTimeout(idleTimer.current)
    idleTimer.current = setTimeout(() => setIdle(true), IDLE_DELAY)
  }

  const togglePlay = () => {
    if (video.current.paused) video.current.play().catch(() => {})
    else video.current.pause()
  }

  const seek = (seconds) => {
    if (!duration) return
    const target = clamp(seconds, duration)
    video.current.currentTime = target
    setTime(target)
  }

  const toggleMute = () => {
    if (silent && level === 0) setLevel(DEFAULT_LEVEL)
    setMuted(!silent)
  }

  const changeLevel = (value) => {
    setLevel(value)
    setMuted(false)
  }

  const toggleFullscreen = () => {
    if (document.fullscreenElement) document.exitFullscreen()
    else if (container.current.requestFullscreen) container.current.requestFullscreen().catch(() => {})
    else video.current.webkitEnterFullscreen?.() // iPhone
  }

  const onKeyDown = (event) => {
    if (event.ctrlKey || event.metaKey || event.altKey) return
    const actions = {
      ArrowLeft: () => seek(video.current.currentTime - SKIP),
      ArrowRight: () => seek(video.current.currentTime + SKIP),
      f: toggleFullscreen,
      ...(sound && { m: toggleMute }),
      // sur un bouton, espace active déjà le bouton
      ...(event.target.tagName !== 'BUTTON' && { ' ': togglePlay }),
    }
    const action = actions[event.key.length === 1 ? event.key.toLowerCase() : event.key]
    if (!action) return
    event.preventDefault()
    wake()
    action()
  }

  const controlsHidden = playing && idle

  return (
    <div
      ref={container}
      role="group"
      aria-label={title}
      tabIndex={-1}
      style={{ '--ratio': ratio }}
      onKeyDown={onKeyDown}
      onPointerMove={wake}
      onPointerDown={wake}
      onFocus={wake}
      className={cn('group/player relative isolate overflow-hidden bg-black text-white outline-none', fullscreen && controlsHidden ? 'cursor-none' : 'cursor-auto', className)}
    >
      <video
        ref={video}
        src={src}
        poster={poster}
        autoPlay={autoPlay}
        muted={muted}
        playsInline
        preload="metadata"
        onClick={togglePlay}
        onPlay={() => { setPlaying(true); wake() }}
        onPause={() => setPlaying(false)}
        onWaiting={() => setWaiting(true)}
        onPlaying={() => setWaiting(false)}
        onSeeked={() => setWaiting(false)}
        onTimeUpdate={(e) => !e.currentTarget.seeking && setTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setRatio(e.currentTarget.videoWidth / e.currentTarget.videoHeight)}
        onDurationChange={(e) => setDuration(Number.isFinite(e.currentTarget.duration) ? e.currentTarget.duration : 0)}
        className="block size-full object-contain"
      />

      {!playing && !waiting && (
        <span aria-hidden className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <span className="flex size-18 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-2xl">
            <Play className="size-7 translate-x-0.5 fill-current" />
          </span>
        </span>
      )}
      {waiting && (
        <span role="status" aria-label="Chargement" className="pointer-events-none absolute top-1/2 left-1/2 -mt-6 -ml-6 size-12 animate-spin rounded-full border-3 border-white/25 border-t-white" />
      )}

      <div
        className={cn(
          'absolute inset-x-0 bottom-0 bg-linear-to-t from-black/80 to-transparent px-3 pt-12 pb-2 transition-opacity duration-300 sm:px-4 sm:pb-3',
          controlsHidden && 'pointer-events-none opacity-0',
        )}
      >
        <Slider
          aria-label="Position dans la vidéo"
          aria-valuetext={`${formatTime(time)} sur ${formatTime(duration)}`}
          value={time}
          max={duration}
          onChange={(e) => seek(Number(e.target.value))}
          className="w-full"
        />
        <div className="mt-1 flex items-center gap-1">
          <ControlButton label={playing ? 'Pause' : 'Lecture'} onClick={togglePlay}>
            {playing ? <Pause className="fill-current" /> : <Play className="fill-current" />}
          </ControlButton>
          {sound && (
            <>
              <ControlButton label={silent ? 'Activer le son' : 'Couper le son'} onClick={toggleMute}>
                <VolumeIcon />
              </ControlButton>
              <Slider aria-label="Volume" value={muted ? 0 : level} max={1} onChange={(e) => changeLevel(Number(e.target.value))} className="w-16 sm:w-24" />
            </>
          )}
          <span className="ml-2 text-sm text-white/90 tabular-nums">
            {formatTime(time)} / {formatTime(duration)}
          </span>
          <ControlButton label={fullscreen ? 'Quitter le plein écran' : 'Plein écran'} onClick={toggleFullscreen} className="ml-auto">
            {fullscreen ? <Minimize /> : <Maximize />}
          </ControlButton>
        </div>
      </div>
    </div>
  )
}
