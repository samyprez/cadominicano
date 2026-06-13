'use client'

import { useState } from 'react'
import type { ChatMessage } from '@/app/types'

interface Props {
  messages: ChatMessage[]
}

export default function CommunityChat({ messages: initialMessages }: Props) {
  const [messages, setMessages] = useState(initialMessages)
  const [input, setInput] = useState('')

  const sendMessage = () => {
    const text = input.trim()
    if (!text) return
    const newMsg: ChatMessage = {
      id: Date.now(),
      user_name: 'Tu',
      user_city: null,
      content: text,
      created_at: new Date().toISOString(),
    }
    setMessages(prev => [...prev, newMsg])
    setInput('')
  }

  return (
    <section style={{ background: '#f2ede6', padding: '10px 16px 14px' }}>
      <div style={{
        background: '#EBF4FF',
        border: '0.5px solid #C2D9F8',
        borderRadius: 12, padding: 11,
      }}>
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          marginBottom: 8,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#FD3C22', display: 'inline-block' }} />
            <span style={{
              fontFamily: '"Bebas Neue", sans-serif',
              fontSize: 15, color: '#1A6EBF', letterSpacing: '0.04em',
            }}>Chat Comunidad</span>
          </div>
          <span style={{ fontFamily: 'Barlow, sans-serif', fontSize: 10, color: '#5B9BD5' }}>
            47 en linea
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          {messages.map(msg => {
            const isMe = msg.user_name === 'Tu'
            return (
              <div
                key={msg.id}
                style={{
                  background: isMe ? '#FD3C22' : '#fff',
                  border: `0.5px solid ${isMe ? '#FD3C22' : '#C2D9F8'}`,
                  borderRadius: 9,
                  borderBottomLeftRadius: isMe ? 9 : 2,
                  borderBottomRightRadius: isMe ? 2 : 9,
                  padding: '5px 9px',
                  maxWidth: '88%',
                  alignSelf: isMe ? 'flex-end' : 'flex-start',
                }}
              >
                {!isMe && (
                  <div style={{
                    fontFamily: '"Bebas Neue", sans-serif',
                    fontSize: 11, color: '#1A6EBF',
                    letterSpacing: '0.04em', marginBottom: 1,
                  }}>
                    {msg.user_name}{msg.user_city ? ` · ${msg.user_city}` : ''}
                  </div>
                )}
                <div style={{
                  fontFamily: 'Barlow, sans-serif',
                  fontSize: 11, color: isMe ? '#fff' : '#1a1a1a', lineHeight: 1.35,
                }}>
                  {msg.content}
                </div>
              </div>
            )
          })}
        </div>

        <div style={{ display: 'flex', gap: 6, marginTop: 8, alignItems: 'center' }}>
          <input
            type="text"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && sendMessage()}
            placeholder="Escribe un mensaje..."
            style={{
              flex: 1,
              background: '#fff',
              border: '0.5px solid #C2D9F8',
              borderRadius: 20,
              padding: '6px 11px',
              fontFamily: 'Barlow, sans-serif',
              fontSize: 11,
              color: '#1a1a1a',
              outline: 'none',
            }}
          />
          <button
            onClick={sendMessage}
            aria-label="Enviar mensaje"
            style={{
              width: 28, height: 28,
              background: '#FD3C22',
              border: 'none', borderRadius: '50%',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer', flexShrink: 0,
            }}
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
          </button>
        </div>
      </div>
    </section>
  )
}
