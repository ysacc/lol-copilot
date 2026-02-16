import React from 'react';
import {
    IonModal, IonHeader, IonToolbar, IonButtons, IonButton,
    IonTitle, IonContent, IonText, IonBadge, IonThumbnail, IonIcon
} from '@ionic/react';
import { closeOutline, flashOutline, cubeOutline } from 'ionicons/icons';

interface Props {
    item: any | null;
    onDismiss: () => void;
}

const ItemDetailModal: React.FC<Props> = ({ item, onDismiss }) => {
    return (
        <IonModal isOpen={!!item} onDidDismiss={onDismiss} initialBreakpoint={0.5} breakpoints={[0, 0.5, 0.95]} mode="ios">
            <IonContent className="ion-padding" style={{ '--background': 'var(--ion-background-color)' }}>
                {item && (
                    <>
                        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '10px' }}>
                            <div style={{ width: '40px', height: '4px', background: 'rgba(255,255,255,0.2)', borderRadius: '2px' }}></div>
                        </div>

                        <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '24px' }}>
                            <div className="glass-panel" style={{ padding: '8px', borderRadius: '16px', border: '1px solid var(--ion-color-primary)' }}>
                                <IonThumbnail style={{ width: '80px', height: '80px' }}>
                                    <img src={`https://ddragon.leagueoflegends.com/cdn/14.3.1/img/item/${item.image.full}`} alt={item.name} />
                                </IonThumbnail>
                            </div>
                            <div>
                                <h2 style={{ margin: 0, fontSize: '1.5rem', fontWeight: '900', color: 'white' }}>{item.name}</h2>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '5px', marginTop: '5px' }}>
                                    <IonIcon icon={flashOutline} color="warning" />
                                    <IonText color="warning">
                                        <p style={{ fontWeight: '800', margin: 0, fontSize: '1.1rem' }}>{item.gold.total} GOLD</p>
                                    </IonText>
                                </div>
                            </div>
                        </div>

                        <div style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}>
                            {item.tags?.map((t: string) => (
                                <IonBadge key={t} color="secondary" style={{ padding: '4px 12px', borderRadius: '4px', fontSize: '0.65rem' }}>{t.toUpperCase()}</IonBadge>
                            ))}
                        </div>

                        <div className="glass-panel" style={{ padding: '20px', borderLeft: '4px solid var(--ion-color-primary)' }}>
                            <h3 style={{ marginTop: 0, color: 'var(--ion-color-primary)', fontSize: '0.8rem', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Properties</h3>
                            <div
                                style={{
                                    lineHeight: '1.6',
                                    fontSize: '0.95rem',
                                    color: 'white',
                                    opacity: 0.9
                                }}
                                dangerouslySetInnerHTML={{ __html: item.description }}
                            />
                        </div>

                        {item.plaintext && (
                            <div style={{ marginTop: '15px', padding: '10px', display: 'flex', gap: '10px', alignItems: 'center' }}>
                                <IonIcon icon={cubeOutline} color="medium" />
                                <p style={{ fontStyle: 'italic', fontSize: '0.85rem', color: 'var(--ion-color-medium)', margin: 0 }}>
                                    "{item.plaintext}"
                                </p>
                            </div>
                        )}

                        <IonButton expand="block" mode="ios" onClick={onDismiss} className="ion-margin-top" style={{ '--background': 'rgba(255,255,255,0.05)', '--color': 'white' }}>
                            CLOSE
                        </IonButton>
                    </>
                )}
            </IonContent>
        </IonModal>
    );
};

export default ItemDetailModal;
