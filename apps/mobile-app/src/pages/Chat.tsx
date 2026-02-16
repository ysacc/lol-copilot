import React, { useState, useRef, useEffect } from 'react';
import {
    IonContent, IonHeader, IonPage, IonTitle, IonToolbar,
    IonFooter, IonInput, IonButton, IonIcon, IonList, IonText
} from '@ionic/react';
import { sendOutline, chatbubbleEllipsesOutline } from 'ionicons/icons';
import { useChatStore } from '../store/useChatStore';
import ChampionCard from '../components/cards/ChampionCard';
import axios from 'axios';
import './Chat.css';

const Chat: React.FC = () => {
    const { messages, addMessage, isLoading, setLoading } = useChatStore();
    const [input, setInput] = useState('');
    const contentRef = useRef<HTMLIonContentElement>(null);

    const handleSend = async () => {
        if (!input.trim() || isLoading) return;

        const userMsg = input;
        setInput('');
        addMessage(userMsg);

        setLoading(true);
        try {
            const { data } = await axios.post('http://localhost:3000/api/chat', {
                message: userMsg
            });
            addMessage(data.answer, data);
        } catch {
            addMessage("Lo siento, la conexión con la Grieta del Invocador se ha perdido. Reintenta pronto.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        contentRef.current?.scrollToBottom(300);
    }, [messages]);

    return (
        <IonPage>
            <IonHeader className="ion-no-border">
                <IonToolbar style={{ '--background': 'transparent' }}>
                    <IonTitle style={{ fontWeight: '800', color: 'var(--ion-color-primary)', letterSpacing: '0.1em' }}>COPILOT AI</IonTitle>
                </IonToolbar>
            </IonHeader>
            <IonContent ref={contentRef} fullscreen>
                <div style={{ padding: '16px' }}>
                    <IonList lines="none" style={{ background: 'transparent' }}>
                        {messages.map((m, i) => (
                            <div key={i} className={`msg-container ${m.role}`}>
                                <div className={`msg-bubble ${m.role === 'user' ? 'user-bubble' : 'bot-bubble glass-panel'}`}>
                                    <IonText>{m.text}</IonText>
                                </div>
                                {m.response?.cards && m.response.cards.length > 0 && (
                                    <div className="cards-scroll-container">
                                        {m.response.cards.map((card, ci) => (
                                            <div key={ci} className="card-wrapper">
                                                {card.type === 'champion' && <ChampionCard champion={card as any} />}
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ))}
                        {isLoading && (
                            <div className="msg-container bot">
                                <div className="msg-bubble bot-bubble glass-panel" style={{ opacity: 0.7 }}>
                                    <IonText>Escribiendo...</IonText>
                                </div>
                            </div>
                        )}
                    </IonList>
                </div>
            </IonContent>
            <IonFooter className="ion-no-border" style={{ paddingBottom: '90px' }}>
                <IonToolbar style={{ '--background': 'transparent' }}>
                    <div className="chat-input-row" style={{ padding: '0 16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <div className="glass-panel" style={{ flex: 1, padding: '2px 12px', borderRadius: '25px', display: 'flex', alignItems: 'center' }}>
                            <IonInput
                                placeholder="Escribe un mensaje..."
                                value={input}
                                onIonInput={e => setInput(e.detail.value!)}
                                onKeyUp={e => e.key === 'Enter' && handleSend()}
                                style={{ '--color': 'white' }}
                            />
                        </div>
                        <IonButton
                            mode="ios"
                            style={{ '--border-radius': '50%', width: '45px', height: '45px', '--background': 'var(--ion-color-primary)' }}
                            onClick={handleSend}
                            disabled={isLoading}
                        >
                            <IonIcon slot="icon-only" icon={sendOutline} style={{ color: 'black' }} />
                        </IonButton>
                    </div>
                </IonToolbar>
            </IonFooter>
        </IonPage>
    );
};

export default Chat;
