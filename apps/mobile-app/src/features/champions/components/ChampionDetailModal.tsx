import React from 'react';
import {
    IonModal, IonHeader, IonToolbar, IonButtons, IonButton,
    IonTitle, IonContent, IonList, IonItem, IonLabel, IonThumbnail, IonText, IonBadge, IonSpinner, IonIcon
} from '@ionic/react';
import { useQuery } from '@tanstack/react-query';
import { getChampionDetail } from '../services/championService';
import { closeOutline, flashOutline, shieldOutline, personOutline } from 'ionicons/icons';

interface Props {
    championId: string | null;
    onDismiss: () => void;
}

const ChampionDetailModal: React.FC<Props> = ({ championId, onDismiss }) => {
    const { data: champ, isLoading } = useQuery({
        queryKey: ['champion', championId],
        queryFn: () => getChampionDetail(championId!),
        enabled: !!championId,
    });

    return (
        <IonModal isOpen={!!championId} onDidDismiss={onDismiss} mode="ios">
            <IonContent className="ion-padding" style={{ '--background': 'var(--ion-background-color)' }}>
                {isLoading ? (
                    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%' }}>
                        <IonSpinner color="primary" />
                    </div>
                ) : champ ? (
                    <>
                        {/* Header with Splash */}
                        <div style={{ position: 'relative', margin: '-16px -16px 20px -16px', overflow: 'hidden' }}>
                            <img
                                src={`https://ddragon.leagueoflegends.com/cdn/img/champion/splash/${champ.id}_0.jpg`}
                                alt={champ.name}
                                style={{ width: '100%', height: '350px', objectFit: 'cover' }}
                            />
                            <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'linear-gradient(to top, var(--ion-background-color) 0%, transparent 100%)' }}></div>
                            <IonButton
                                fill="clear"
                                onClick={onDismiss}
                                style={{ position: 'absolute', top: '10px', right: '10px', '--background': 'rgba(0,0,0,0.5)', '--border-radius': '50%', width: '40px', height: '40px' }}
                            >
                                <IonIcon icon={closeOutline} style={{ color: 'white' }} />
                            </IonButton>

                            <div style={{ position: 'absolute', bottom: '20px', left: '20px' }}>
                                <IonText color="primary">
                                    <h1 style={{ margin: 0, fontSize: '3rem', fontWeight: '900', letterSpacing: '0.05em', textTransform: 'uppercase' }}>{champ.name}</h1>
                                </IonText>
                                <IonText color="light">
                                    <p style={{ margin: 0, fontSize: '1rem', fontWeight: '600', opacity: 0.8, textTransform: 'uppercase' }}>{champ.title}</p>
                                </IonText>
                                <div style={{ marginTop: '10px', display: 'flex', gap: '8px' }}>
                                    {champ.tags?.map((t: string) => (
                                        <IonBadge key={t} color="secondary" style={{ padding: '4px 12px', borderRadius: '4px' }}>{t.toUpperCase()}</IonBadge>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Lore Section */}
                        <div className="glass-panel" style={{ padding: '20px', marginBottom: '20px' }}>
                            <h3 style={{ marginTop: 0, color: 'var(--ion-color-primary)', fontSize: '0.9rem', fontWeight: 'bold', textTransform: 'uppercase' }}>Biography</h3>
                            <IonText color="light">
                                <p style={{ lineHeight: '1.6', fontSize: '0.9rem', opacity: 0.9 }}>{champ.lore}</p>
                            </IonText>
                        </div>

                        {/* Abilities */}
                        <div style={{ marginBottom: '20px' }}>
                            <h3 style={{ color: 'var(--ion-color-secondary)', fontSize: '0.9rem', fontWeight: 'bold', textTransform: 'uppercase', marginBottom: '15px' }}>Abilities</h3>

                            <div className="glass-panel" style={{ padding: '8px' }}>
                                <IonItem lines="none" style={{ '--background': 'transparent' }}>
                                    <IonThumbnail slot="start" style={{ width: '48px', height: '48px', borderRadius: '8px', overflow: 'hidden' }}>
                                        <img src={`https://ddragon.leagueoflegends.com/cdn/14.3.1/img/passive/${champ.passive.image.full}`} alt="P" />
                                    </IonThumbnail>
                                    <IonLabel>
                                        <h2 style={{ fontSize: '1rem', fontWeight: 'bold' }}>{champ.passive.name} <span style={{ color: 'var(--ion-color-medium)', fontSize: '0.7rem' }}>PASIVE</span></h2>
                                    </IonLabel>
                                </IonItem>

                                {champ.spells.map((spell: any, index: number) => (
                                    <IonItem key={spell.id} lines="none" style={{ '--background': 'transparent' }}>
                                        <IonThumbnail slot="start" style={{ width: '48px', height: '48px', borderRadius: '8px', overflow: 'hidden' }}>
                                            <img src={`https://ddragon.leagueoflegends.com/cdn/14.3.1/img/spell/${spell.image.full}`} alt={spell.name} />
                                        </IonThumbnail>
                                        <IonLabel>
                                            <h2 style={{ fontSize: '1rem', fontWeight: 'bold' }}>{spell.name} <span style={{ color: 'var(--ion-color-primary)', fontSize: '0.7rem' }}>{['Q', 'W', 'E', 'R'][index]}</span></h2>
                                        </IonLabel>
                                    </IonItem>
                                ))}
                            </div>
                        </div>

                        {/* Stats Section */}
                        <div className="glass-panel" style={{ padding: '20px' }}>
                            <h3 style={{ marginTop: 0, color: 'var(--ion-color-tertiary)', fontSize: '0.9rem', fontWeight: 'bold', textTransform: 'uppercase' }}>Base Stats</h3>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginTop: '10px' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                    <div style={{ width: '3px', height: '20px', background: 'var(--ion-color-danger)' }}></div>
                                    <IonText style={{ fontSize: '0.8rem' }}><span color="medium">HP:</span> {champ.stats.hp}</IonText>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                    <div style={{ width: '3px', height: '20px', background: 'var(--ion-color-primary)' }}></div>
                                    <IonText style={{ fontSize: '0.8rem' }}><span color="medium">ATK:</span> {champ.stats.attackdamage}</IonText>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                    <div style={{ width: '3px', height: '20px', background: 'var(--ion-color-secondary)' }}></div>
                                    <IonText style={{ fontSize: '0.8rem' }}><span color="medium">ARM:</span> {champ.stats.armor}</IonText>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                    <div style={{ width: '3px', height: '20px', background: 'var(--ion-color-warning)' }}></div>
                                    <IonText style={{ fontSize: '0.8rem' }}><span color="medium">SPD:</span> {champ.stats.movespeed}</IonText>
                                </div>
                            </div>
                        </div>
                    </>
                ) : null}
            </IonContent>
        </IonModal>
    );
};

export default ChampionDetailModal;
