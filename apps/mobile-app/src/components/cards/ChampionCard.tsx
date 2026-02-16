import React, { useState } from 'react';
import {
    IonCard, IonCardTitle,
    IonModal, IonHeader, IonToolbar, IonButtons, IonButton,
    IonTitle, IonContent, IonList, IonItem, IonLabel, IonThumbnail, IonText, IonBadge, IonIcon
} from '@ionic/react';
import { chevronForwardOutline } from 'ionicons/icons';
import type { IChampionCard } from '../../types/index';
import './ChampionCard.css';

interface Props {
    champion: IChampionCard;
}

const ChampionCard: React.FC<Props> = ({ champion }) => {
    const [showModal, setShowModal] = useState(false);
    const data = champion.data as any;

    return (
        <>
            <IonCard className="glass-card champion-compact-card" onClick={() => setShowModal(true)}>
                <div className="compact-card-content">
                    <IonThumbnail slot="start" className="champion-thumb">
                        <img alt={champion.title} src={champion.image} />
                    </IonThumbnail>
                    <div className="champion-info">
                        <IonCardTitle>{champion.title}</IonCardTitle>
                        <IonText color="medium">
                            <p>{data?.title}</p>
                        </IonText>
                    </div>
                    <div className="action-area">
                        <IonIcon icon={chevronForwardOutline} />
                    </div>
                </div>
            </IonCard>

            <IonModal isOpen={showModal} onDidDismiss={() => setShowModal(false)} className="champion-modal">
                <IonHeader>
                    <IonToolbar>
                        <IonTitle>{champion.title}</IonTitle>
                        <IonButtons slot="end">
                            <IonButton onClick={() => setShowModal(false)}>Cerrar</IonButton>
                        </IonButtons>
                    </IonToolbar>
                </IonHeader>
                <IonContent className="ion-padding">
                    <div className="modal-header">
                        <img src={champion.image} alt={champion.title} className="modal-splash" />
                        <div className="modal-title-box">
                            <h1>{champion.title}</h1>
                            <p className="subtitle">{data?.title}</p>
                            <div className="tags">
                                {data?.tags?.map((t: string) => (
                                    <IonBadge key={t} color="secondary" style={{ marginRight: '5px' }}>{t}</IonBadge>
                                ))}
                            </div>
                        </div>
                    </div>

                    <section className="modal-section">
                        <h3>Historia</h3>
                        <IonText color="dark">
                            <p className="lore-text">{data?.lore}</p>
                        </IonText>
                    </section>

                    <section className="modal-section">
                        <h3>Habilidades</h3>
                        <IonList lines="none">
                            {/* Passive */}
                            {data?.passive && (
                                <IonItem className="ability-item">
                                    <IonThumbnail slot="start">
                                        <img src={`https://ddragon.leagueoflegends.com/cdn/14.2.1/img/passive/${data.passive.image.full}`} alt="P" />
                                    </IonThumbnail>
                                    <IonLabel>
                                        <h2>{data.passive.name} (Pasiva)</h2>
                                        <p>{data.passive.description}</p>
                                    </IonLabel>
                                </IonItem>
                            )}
                            {/* Spells */}
                            {data?.spells?.map((spell: any, index: number) => (
                                <IonItem key={spell.id} className="ability-item">
                                    <IonThumbnail slot="start">
                                        <img src={`https://ddragon.leagueoflegends.com/cdn/14.2.1/img/spell/${spell.image.full}`} alt={spell.name} />
                                    </IonThumbnail>
                                    <IonLabel>
                                        <h2>{spell.name} ({['Q', 'W', 'E', 'R'][index]})</h2>
                                        <p>{spell.description}</p>
                                    </IonLabel>
                                </IonItem>
                            ))}
                        </IonList>
                    </section>

                    <section className="modal-section stats-grid">
                        <h3>Estadísticas Base</h3>
                        <div className="stats-container">
                            <div className="stat"><span>Vida:</span> {data?.stats?.hp}</div>
                            <div className="stat"><span>Maná:</span> {data?.stats?.mp}</div>
                            <div className="stat"><span>Ataque:</span> {data?.stats?.attackdamage}</div>
                            <div className="stat"><span>Alcance:</span> {data?.stats?.attackrange}</div>
                        </div>
                    </section>
                </IonContent>
            </IonModal>
        </>
    );
};

export default ChampionCard;
