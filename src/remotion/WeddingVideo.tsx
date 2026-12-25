import React from 'react';
import {
  Sequence,
  Audio,
  Video,
  staticFile,
  interpolate,
  useCurrentFrame,
} from 'remotion';
import { weddingConfig } from '../config/weddingConfig';

export const WeddingVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const sceneDuration = 150; // 5 seconds at 30 fps

  return (
    <div
      style={{
        width: 1080,
        height: 1920,
        backgroundColor: '#051612',
        color: '#FFF8E7',
        fontFamily: "'Outfit', sans-serif",
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* EMBEDDED TRENDING PUNJABI DHOL BEAT SOUNDTRACK */}
      <Audio src={staticFile('audio/trending_dhol_beat.mp3')} volume={0.9} />

      {/* Decorative Chamak Patti Top & Bottom Borders */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 12,
          background:
            'repeating-linear-gradient(45deg, #D81B60, #D81B60 16px, #F4B41A 16px, #F4B41A 32px, #00A896 32px, #00A896 48px, #FF6F00 48px, #FF6F00 64px)',
          zIndex: 50,
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: 12,
          background:
            'repeating-linear-gradient(45deg, #D81B60, #D81B60 16px, #F4B41A 16px, #F4B41A 32px, #00A896 32px, #00A896 48px, #FF6F00 48px, #FF6F00 64px)',
          zIndex: 50,
        }}
      />

      {/* ========================================================= */}
      {/* SCENE 01: THE MAGICAL INVITATION OPENING (0 - 150 frames) */}
      {/* ========================================================= */}
      <Sequence from={0} durationInFrames={sceneDuration}>
        {(() => {
          const sFrame = frame;
          const textOpacity = interpolate(sFrame, [20, 50], [0, 1], { extrapolateRight: 'clamp' });
          const scale = interpolate(sFrame, [0, 150], [1, 1.04], { extrapolateRight: 'clamp' });

          return (
            <div style={{ position: 'relative', width: '100%', height: '100%', transform: `scale(${scale})` }}>
              {/* 100% Full Opacity Google Flow Video */}
              <Video
                src={staticFile('videos/scene01_opening.mp4')}
                style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 1 }}
              />
              {/* Subtle top & bottom vignette */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(to bottom, rgba(0,0,0,0.7) 0%, transparent 20%, transparent 70%, rgba(5,22,18,0.95) 100%)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  padding: '80px 60px',
                }}
              >
                {/* Top Bismillah */}
                <div style={{ textAlign: 'center' }}>
                  <div
                    style={{
                      display: 'inline-block',
                      padding: '12px 35px',
                      borderRadius: 99,
                      background: 'rgba(0,0,0,0.65)',
                      border: '2px solid #F4B41A',
                      fontFamily: "'Gulzar', serif",
                      fontSize: 34,
                      color: '#F4B41A',
                    }}
                  >
                    {weddingConfig.messages.bismillahUrdu}
                  </div>
                </div>

                {/* Bottom Floating Lower-Third Couple Reveal */}
                <div
                  style={{
                    opacity: textOpacity,
                    backgroundColor: 'rgba(0, 0, 0, 0.85)',
                    borderRadius: 32,
                    padding: '35px 40px',
                    border: '3px solid #F4B41A',
                    boxShadow: '0 25px 60px rgba(0,0,0,0.9)',
                    textAlign: 'center',
                  }}
                >
                  <div style={{ fontSize: 22, letterSpacing: '0.15em', color: '#FFE082', textTransform: 'uppercase', marginBottom: 10 }}>
                    {weddingConfig.messages.celebrationOfLoveEn}
                  </div>
                  <div style={{ fontFamily: "'Gulzar', serif", fontSize: 28, color: '#FFF8E7', marginBottom: 15 }}>
                    {weddingConfig.messages.celebrationOfLoveUrdu}
                  </div>
                  <div style={{ borderTop: '2px solid rgba(244,180,26,0.4)', borderBottom: '2px solid rgba(244,180,26,0.4)', padding: '15px 0' }}>
                    <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 58, color: '#FFF', fontWeight: 900 }}>
                      {weddingConfig.couple.brideNameEn} <span style={{ color: '#E91E63' }}>&</span> {weddingConfig.couple.groomNameEn}
                    </div>
                    <div style={{ fontFamily: "'Gulzar', serif", fontSize: 52, color: '#F4B41A', fontWeight: 'bold' }}>
                      {weddingConfig.couple.brideNameUrdu} اور {weddingConfig.couple.groomNameUrdu}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })()}
      </Sequence>

      {/* ========================================================= */}
      {/* SCENE 02: THE JOURNEY BEGINS (150 - 300 frames)           */}
      {/* ========================================================= */}
      <Sequence from={150} durationInFrames={sceneDuration}>
        <div style={{ position: 'relative', width: '100%', height: '100%' }}>
          <Video
            src={staticFile('videos/scene02_journey.mp4')}
            style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 1 }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(to bottom, rgba(0,0,0,0.7) 0%, transparent 20%, transparent 70%, rgba(5,22,18,0.95) 100%)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              padding: '80px 60px',
            }}
          >
            <div style={{ textAlign: 'center' }}>
              <div
                style={{
                  display: 'inline-block',
                  padding: '10px 30px',
                  borderRadius: 99,
                  background: 'rgba(0,0,0,0.65)',
                  border: '2px solid #F4B41A',
                  color: '#F4B41A',
                  fontSize: 22,
                  fontWeight: 'bold',
                  letterSpacing: '0.15em',
                }}
              >
                SCENE 02 • THE WEDDING JOURNEY
              </div>
            </div>

            <div
              style={{
                backgroundColor: 'rgba(0, 0, 0, 0.85)',
                borderRadius: 28,
                padding: '30px 40px',
                border: '2px solid #F4B41A',
                textAlign: 'center',
              }}
            >
              <div style={{ fontFamily: "'Gulzar', serif", fontSize: 44, color: '#F4B41A', marginBottom: 10 }}>
                {weddingConfig.messages.journeyIntroUrdu}
              </div>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 30, color: '#FFF8E7', fontStyle: 'italic' }}>
                &ldquo;{weddingConfig.messages.journeyIntroEn}&rdquo;
              </div>
            </div>
          </div>
        </div>
      </Sequence>

      {/* ========================================================= */}
      {/* SCENE 03: DHOLKI CELEBRATION (300 - 450 frames)           */}
      {/* ========================================================= */}
      <Sequence from={300} durationInFrames={sceneDuration}>
        <RemotionEventScene
          event={weddingConfig.events.dholki}
          sceneNumber="03"
          videoSrc={staticFile('videos/scene03_dholki.mp4')}
        />
      </Sequence>

      {/* ========================================================= */}
      {/* SCENE 04: MAYUN CELEBRATION (450 - 600 frames)            */}
      {/* ========================================================= */}
      <Sequence from={450} durationInFrames={sceneDuration}>
        <RemotionEventScene
          event={weddingConfig.events.mayun}
          sceneNumber="04"
          videoSrc={staticFile('videos/scene04_mayun.mp4')}
        />
      </Sequence>

      {/* ========================================================= */}
      {/* SCENE 05: MEHNDI CELEBRATION (600 - 750 frames)           */}
      {/* ========================================================= */}
      <Sequence from={600} durationInFrames={sceneDuration}>
        <RemotionEventScene
          event={weddingConfig.events.mehndi}
          sceneNumber="05"
          videoSrc={staticFile('videos/scene05_mehndi.mp4')}
        />
      </Sequence>

      {/* ========================================================= */}
      {/* SCENE 06: THE ROYAL BARAT ENTRANCE (750 - 900 frames)     */}
      {/* ========================================================= */}
      <Sequence from={750} durationInFrames={sceneDuration}>
        <RemotionEventScene
          event={weddingConfig.events.barat}
          sceneNumber="06"
          videoSrc={staticFile('videos/scene06_barat.mp4')}
        />
      </Sequence>

      {/* ========================================================= */}
      {/* SCENE 07: DHOL PERFORMANCE & DATE REVEAL (900 - 1050 frames) */}
      {/* ========================================================= */}
      <Sequence from={900} durationInFrames={sceneDuration}>
        <div style={{ position: 'relative', width: '100%', height: '100%' }}>
          <Video
            src={staticFile('videos/scene07_dhol.mp4')}
            style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 1 }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(to bottom, rgba(0,0,0,0.7) 0%, transparent 20%, transparent 70%, rgba(5,22,18,0.95) 100%)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              padding: '80px 60px',
            }}
          >
            <div style={{ textAlign: 'center' }}>
              <div
                style={{
                  display: 'inline-block',
                  padding: '10px 30px',
                  borderRadius: 99,
                  background: 'rgba(0,0,0,0.65)',
                  border: '2px solid #F4B41A',
                  color: '#F4B41A',
                  fontSize: 22,
                  fontWeight: 'bold',
                }}
              >
                SCENE 07 • THE SACRED WEDDING DAY
              </div>
            </div>

            <div
              style={{
                backgroundColor: 'rgba(0, 0, 0, 0.88)',
                borderRadius: 32,
                padding: '35px 40px',
                border: '3px solid #F4B41A',
                textAlign: 'center',
              }}
            >
              <div style={{ fontFamily: "'Gulzar', serif", fontSize: 56, color: '#F4B41A', fontWeight: 'bold', marginBottom: 10 }}>
                {weddingConfig.weddingDay.dateUrdu}
              </div>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 44, color: '#FFF', fontWeight: 800, marginBottom: 15 }}>
                {weddingConfig.weddingDay.dateEn}
              </div>
              <div style={{ fontSize: 26, color: '#FFE082', marginBottom: 10 }}>
                {weddingConfig.weddingDay.venueEn}
              </div>
              <div style={{ fontSize: 22, color: '#FFF', textTransform: 'uppercase' }}>
                {weddingConfig.weddingDay.timeEn} • {weddingConfig.weddingDay.cityEn}
              </div>
            </div>
          </div>
        </div>
      </Sequence>

      {/* ========================================================= */}
      {/* SCENE 08: LIVE WEDDING COUNTDOWN (1050 - 1200 frames)      */}
      {/* ========================================================= */}
      <Sequence from={1050} durationInFrames={sceneDuration}>
        <div style={{ position: 'relative', width: '100%', height: '100%' }}>
          <Video
            src={staticFile('videos/scene08_countdown.mp4')}
            style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 1 }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(to bottom, rgba(0,0,0,0.7) 0%, transparent 20%, transparent 70%, rgba(5,22,18,0.95) 100%)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              padding: '80px 60px',
            }}
          >
            <div style={{ textAlign: 'center' }}>
              <div
                style={{
                  display: 'inline-block',
                  padding: '10px 30px',
                  borderRadius: 99,
                  background: 'rgba(0,0,0,0.65)',
                  border: '2px solid #F4B41A',
                  color: '#F4B41A',
                  fontSize: 22,
                  fontWeight: 'bold',
                }}
              >
                SCENE 08 • LIVE WEDDING COUNTDOWN
              </div>
            </div>

            <div
              style={{
                backgroundColor: 'rgba(15, 15, 15, 0.92)',
                borderRadius: 28,
                padding: '30px 40px',
                border: '5px solid #F4B41A',
                textAlign: 'center',
              }}
            >
              <div style={{ fontSize: 24, fontFamily: "'Bungee', sans-serif", color: '#F4B41A', letterSpacing: '0.15em' }}>
                {weddingConfig.weddingDay.numberPlateCity} • PAKISTAN
              </div>
              <div style={{ fontSize: 72, fontFamily: "'Bungee', sans-serif", color: '#F4B41A', margin: '10px 0' }}>
                {weddingConfig.weddingDay.numberPlateText}
              </div>
              <div style={{ fontFamily: "'Gulzar', serif", fontSize: 38, color: '#FFE082' }}>
                {weddingConfig.messages.countdownTitleUrdu}
              </div>
            </div>
          </div>
        </div>
      </Sequence>

      {/* ========================================================= */}
      {/* SCENE 09: THE GRAND FINALE & RSVP (1200 - 1350 frames)     */}
      {/* ========================================================= */}
      <Sequence from={1200} durationInFrames={sceneDuration}>
        <div style={{ position: 'relative', width: '100%', height: '100%' }}>
          <Video
            src={staticFile('videos/scene09_finale.mp4')}
            style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 1 }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(to bottom, rgba(0,0,0,0.7) 0%, transparent 20%, transparent 70%, rgba(5,22,18,0.95) 100%)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              padding: '80px 60px',
            }}
          >
            <div style={{ textAlign: 'center' }}>
              <div
                style={{
                  display: 'inline-block',
                  padding: '10px 30px',
                  borderRadius: 99,
                  background: 'rgba(0,0,0,0.65)',
                  border: '2px solid #F4B41A',
                  color: '#F4B41A',
                  fontSize: 22,
                  fontWeight: 'bold',
                }}
              >
                SCENE 09 • THE GRAND FINALE
              </div>
            </div>

            <div
              style={{
                backgroundColor: 'rgba(0, 0, 0, 0.9)',
                borderRadius: 32,
                padding: '35px 40px',
                border: '3px solid #F4B41A',
                textAlign: 'center',
              }}
            >
              <div style={{ fontFamily: "'Gulzar', serif", fontSize: 34, color: '#FFE082', marginBottom: 10 }}>
                {weddingConfig.messages.finaleInvitationUrdu}
              </div>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 54, fontWeight: 900, color: '#FFF' }}>
                {weddingConfig.couple.brideNameEn} & {weddingConfig.couple.groomNameEn}
              </div>
              <div style={{ fontSize: 26, color: '#FFE082', margin: '15px 0' }}>
                {weddingConfig.weddingDay.dateEn} • {weddingConfig.weddingDay.venueEn}
              </div>
              <div style={{ borderTop: '2px solid rgba(244,180,26,0.3)', paddingTop: 15, fontSize: 22, color: '#FFF' }}>
                RSVP: {weddingConfig.rsvp.contactPersons[0]} • {weddingConfig.rsvp.email}
              </div>
            </div>
          </div>
        </div>
      </Sequence>
    </div>
  );
};

interface RemotionEventSceneProps {
  event: (typeof weddingConfig.events)[keyof typeof weddingConfig.events];
  sceneNumber: string;
  videoSrc: string;
}

const RemotionEventScene: React.FC<RemotionEventSceneProps> = ({ event, sceneNumber, videoSrc }) => {
  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      {/* 100% Full Opacity Google Flow Video */}
      <Video src={videoSrc} style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 1 }} />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to bottom, rgba(0,0,0,0.7) 0%, transparent 20%, transparent 70%, rgba(5,22,18,0.95) 100%)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '80px 60px',
        }}
      >
        <div style={{ textAlign: 'center' }}>
          <div
            style={{
              display: 'inline-block',
              padding: '10px 30px',
              borderRadius: 99,
              background: 'rgba(0,0,0,0.65)',
              border: '2px solid #F4B41A',
              color: '#F4B41A',
              fontSize: 22,
              fontWeight: 'bold',
            }}
          >
            SCENE {sceneNumber} • {event.themeTag}
          </div>
        </div>

        <div
          style={{
            backgroundColor: 'rgba(0, 0, 0, 0.88)',
            borderRadius: 32,
            padding: '35px 40px',
            border: '3px solid #F4B41A',
            textAlign: 'center',
          }}
        >
          <div style={{ fontFamily: "'Gulzar', serif", fontSize: 60, color: '#F4B41A', fontWeight: 'bold' }}>
            {event.titleUrdu}
          </div>
          <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 44, color: '#FFF', fontWeight: 800, marginBottom: 15 }}>
            {event.titleEn}
          </div>
          <div style={{ fontSize: 24, fontStyle: 'italic', color: 'rgba(255,248,231,0.85)', marginBottom: 20 }}>
            &ldquo;{event.descriptionEn}&rdquo;
          </div>
          <div style={{ borderTop: '2px solid rgba(244,180,26,0.3)', paddingTop: 15 }}>
            <div style={{ fontSize: 24, color: '#F4B41A', fontWeight: 'bold' }}>📅 {event.dateEn} ({event.dateUrdu})</div>
            <div style={{ fontSize: 22, color: '#FFF', marginTop: 8 }}>⏰ {event.timeEn}</div>
            <div style={{ fontSize: 22, color: '#FFE082', marginTop: 8 }}>📍 {event.venueEn}</div>
          </div>
        </div>
      </div>
    </div>
  );
};
