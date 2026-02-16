import { useState } from 'react';
import { IonContent, IonList, IonItem, IonLabel, IonSelect, IonSelectOption, IonButton, IonIcon, IonHeader, IonToolbar, IonTitle, IonPage, IonText } from '@ionic/react';
import { saveOutline, constructOutline, sparklesOutline } from 'ionicons/icons';
import { useAuthStore } from '../../auth/store/authStore';

const BuildsPage: React.FC = () => {
    const { isAuthenticated, user } = useAuthStore();
    const [build, setBuild] = useState({ championId: '', role: 'MID', items: [] });

    const handleSave = async () => {
        if (!isAuthenticated) {
            alert('Please login to save your tactical builds.');
            return;
        }
        console.log('Saving build for user:', user?.id, build);
        alert('Build saved to your profiles!');
    };

    return (
        <IonPage>
            <IonHeader className="ion-no-border">
                <IonToolbar transparent>
                    <IonTitle style={{ fontWeight: '800', color: 'var(--ion-color-tertiary)', letterSpacing: '0.1em' }}>STRATEGY</IonTitle>
                </IonToolbar>
            </IonHeader>
            <IonContent fullscreen>
                <div style={{ padding: '24px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
                        <IonIcon icon={constructOutline} style={{ fontSize: '1.5rem', color: 'var(--ion-color-tertiary)' }} />
                        <h2 style={{ fontSize: '1.4rem', fontWeight: '900', margin: 0, textTransform: 'uppercase' }}>Build Creator</h2>
                    </div>

                    <div className="glass-panel" style={{ padding: '16px', marginBottom: '24px' }}>
                        <IonList lines="none" style={{ background: 'transparent' }}>
                            <IonItem style={{ '--background': 'transparent', marginBottom: '16px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                                <IonLabel position="stacked" style={{ color: 'var(--ion-color-primary)', fontWeight: 'bold', fontSize: '0.7rem' }}>CHAMPION</IonLabel>
                                <IonSelect
                                    value={build.championId}
                                    onIonChange={e => setBuild({ ...build, championId: e.detail.value })}
                                    placeholder="Select Champion"
                                    interface="popover"
                                >
                                    <IonSelectOption value="Aatrox">Aatrox</IonSelectOption>
                                    <IonSelectOption value="Ahri">Ahri</IonSelectOption>
                                    <IonSelectOption value="Jinx">Jinx</IonSelectOption>
                                </IonSelect>
                            </IonItem>

                            <IonItem style={{ '--background': 'transparent' }}>
                                <IonLabel position="stacked" style={{ color: 'var(--ion-color-secondary)', fontWeight: 'bold', fontSize: '0.7rem' }}>COMBAT ROLE</IonLabel>
                                <IonSelect
                                    value={build.role}
                                    onIonChange={e => setBuild({ ...build, role: e.detail.value })}
                                    interface="popover"
                                >
                                    <IonSelectOption value="TOP">TOP LANE</IonSelectOption>
                                    <IonSelectOption value="JNG">JUNGLE</IonSelectOption>
                                    <IonSelectOption value="MID">MID LANE</IonSelectOption>
                                    <IonSelectOption value="ADC">BOTTOM AD</IonSelectOption>
                                    <IonSelectOption value="SUP">SUPPORT</IonSelectOption>
                                </IonSelect>
                            </IonItem>
                        </IonList>
                    </div>

                    <div className="glass-panel" style={{ padding: '20px', textAlign: 'center', border: '1px dashed rgba(255,255,255,0.1)' }}>
                        <IonIcon icon={sparklesOutline} style={{ fontSize: '2rem', color: 'var(--ion-color-medium)', opacity: 0.5 }} />
                        <IonText color="medium">
                            <p style={{ margin: '10px 0 0', fontSize: '0.85rem' }}>Items selection coming soon to the builder.</p>
                        </IonText>
                    </div>

                    <IonButton
                        expand="block"
                        onClick={handleSave}
                        className="ion-margin-top"
                        mode="ios"
                        style={{ '--padding-top': '20px', '--padding-bottom': '20px', '--background': 'var(--ion-color-primary)', '--color': 'black', fontWeight: 'bold' }}
                    >
                        <IonIcon slot="start" icon={saveOutline} />
                        SAVE TACTICAL BUILD
                    </IonButton>
                </div>
            </IonContent>
        </IonPage>
    );
};

export default BuildsPage;
