import { useState } from 'react';
import { IonContent, IonGrid, IonRow, IonCol, IonPage, IonHeader, IonToolbar, IonTitle, IonText, IonIcon } from '@ionic/react';
import { useQuery } from '@tanstack/react-query';
import { playCircleOutline, pulseOutline, trophyOutline, musicalNotesOutline, videocamOutline } from 'ionicons/icons';
import { getDashboardData } from '../services/dashboardService';
import { useMediaStore } from '../../../store/mediaStore';
import VideoPlayerModal from '../../../components/VideoPlayerModal';

const ServerStatusCard: React.FC<{ status: any }> = ({ status }) => (
    <div className="glass-panel neon-card" style={{ padding: '12px', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <IonText color="primary">
                <h3 style={{ margin: 0, fontSize: '0.8rem', fontWeight: 'bold', letterSpacing: '0.05em' }}>{status.region}</h3>
            </IonText>
            <div style={{
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                background: status.status === 'online' ? 'var(--ion-color-primary)' : 'var(--ion-color-danger)',
                boxShadow: status.status === 'online' ? '0 0 10px var(--ion-color-primary)' : '0 0 10px var(--ion-color-danger)'
            }}></div>
        </div>
        <IonText color="medium">
            <p style={{ margin: '4px 0 0', fontSize: '0.65rem', textTransform: 'uppercase' }}>{status.status}</p>
        </IonText>
    </div>
);

const Dashboard: React.FC = () => {
    const [selectedVideo, setSelectedVideo] = useState<string | null>(null);

    const { data, isLoading } = useQuery({
        queryKey: ['dashboard'],
        queryFn: getDashboardData,
        refetchInterval: 60000,
    });

    const { setTrack } = useMediaStore();

    if (isLoading) return <div className="ion-padding">Cargando dashboard...</div>;

    return (
        <IonPage>
            <IonHeader className="ion-no-border">
                <IonToolbar style={{ '--background': 'transparent' }}>
                    <IonTitle mode="ios" style={{ fontWeight: '800', letterSpacing: '0.1em', color: 'var(--ion-color-primary)' }}>
                        DASHBOARD
                    </IonTitle>
                </IonToolbar>
            </IonHeader>
            <IonContent fullscreen>
                <div style={{
                    position: 'absolute',
                    top: '-100px',
                    right: '-50px',
                    width: '300px',
                    height: '300px',
                    background: 'radial-gradient(circle, rgba(0, 242, 255, 0.1) 0%, transparent 70%)',
                    zIndex: -1
                }}></div>

                <IonGrid className="ion-padding">
                    {/* Server Status */}
                    <IonRow className="ion-justify-content-center">
                        <IonCol size="12" size-lg="10">
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                                <IonIcon icon={pulseOutline} color="primary" />
                                <h2 style={{ fontSize: '1rem', fontWeight: '700', margin: 0, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Server Status</h2>
                            </div>
                            <div style={{ display: 'flex', gap: '10px', overflowX: 'auto', paddingBottom: '10px', scrollSnapType: 'x mandatory' }}>
                                {data?.servers.map((s: any) => (
                                    <div key={s.region} style={{ minWidth: '110px', scrollSnapAlign: 'start' }}>
                                        <ServerStatusCard status={s} />
                                    </div>
                                ))}
                            </div>
                        </IonCol>
                    </IonRow>

                    {/* Meta Highlights */}
                    <IonRow className="ion-margin-top ion-justify-content-center">
                        <IonCol size="12" size-md="10" size-lg="8">
                            <div className="glass-panel" style={{ padding: '0', overflow: 'hidden', borderLeft: '4px solid var(--ion-color-primary)' }}>
                                <div style={{ padding: '16px' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                        <IonIcon icon={trophyOutline} color="tertiary" />
                                        <h2 style={{ fontSize: '0.9rem', fontWeight: '700', margin: 0, textTransform: 'uppercase' }}>Top Meta Pickup</h2>
                                    </div>
                                    <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', marginTop: '8px' }}>
                                        <span style={{ fontSize: '1.8rem', fontWeight: '900', color: 'var(--ion-color-primary)' }}>{data?.topChampion?.winRate}%</span>
                                        <span style={{ fontSize: '1.2rem', fontWeight: '600' }}>{data?.topChampion?.name}</span>
                                    </div>
                                    <p style={{ margin: '8px 0 0', fontSize: '0.85rem', color: 'var(--ion-text-color)', opacity: 0.8, lineHeight: '1.4' }}>
                                        {data?.meta}
                                    </p>
                                </div>
                            </div>
                        </IonCol>
                    </IonRow>

                    {/* Videos Section */}
                    <IonRow className="ion-margin-top ion-justify-content-center">
                        <IonCol size="12" size-lg="10">
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '15px' }}>
                                <IonIcon icon={videocamOutline} color="primary" />
                                <h2 style={{ fontSize: '1.1rem', fontWeight: '700', margin: 0 }}>FEATURED REELS</h2>
                            </div>
                            <div style={{ display: 'flex', gap: '15px', overflowX: 'auto', paddingBottom: '10px' }}>
                                {data?.videos.map((vid: any) => (
                                    <div key={vid.id} style={{ minWidth: '240px', cursor: 'pointer' }} onClick={() => setSelectedVideo(vid.youtubeId)}>
                                        <div className="glass-panel neon-card" style={{ padding: '8px' }}>
                                            <div style={{ position: 'relative', borderRadius: '12px', overflow: 'hidden' }}>
                                                <img src={vid.thumbnailUrl} alt={vid.title} style={{ width: '100%', height: '135px', objectFit: 'cover' }} />
                                                <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', background: 'rgba(0,0,0,0.6)', borderRadius: '50%', padding: '10px' }}>
                                                    <IonIcon icon={playCircleOutline} style={{ fontSize: '2rem', color: 'var(--ion-color-primary)' }} />
                                                </div>
                                            </div>
                                            <div style={{ marginTop: '10px' }}>
                                                <h3 style={{ margin: 0, fontSize: '0.85rem', fontWeight: 'bold' }}>{vid.title}</h3>
                                                <IonText color="medium"><p style={{ margin: 0, fontSize: '0.7rem' }}>{vid.duration}</p></IonText>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </IonCol>
                    </IonRow>

                    {/* Music Section */}
                    <IonRow className="ion-margin-top ion-justify-content-center">
                        <IonCol size="12" size-lg="10">
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '15px' }}>
                                <IonIcon icon={musicalNotesOutline} color="secondary" />
                                <h2 style={{ fontSize: '1.1rem', fontWeight: '700', margin: 0 }}>RIOT BEATS</h2>
                            </div>
                            <div style={{ display: 'flex', gap: '15px', overflowX: 'auto', paddingBottom: '10px' }}>
                                {data?.music.map((track: any) => (
                                    <div key={track.id} onClick={() => setTrack(track)} style={{ minWidth: '140px', cursor: 'pointer' }}>
                                        <div className="glass-panel" style={{ padding: '8px', borderBottom: '3px solid var(--ion-color-secondary)' }}>
                                            <div style={{ width: '100%', aspectRatio: '1/1', borderRadius: '12px', overflow: 'hidden', position: 'relative' }}>
                                                <img src={track.coverUrl} alt={track.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                                <div style={{ position: 'absolute', top: '0', left: '0', width: '100%', height: '100%', background: 'linear-gradient(to bottom, transparent 50%, rgba(0,0,0,0.8))' }}></div>
                                                <IonIcon icon={playCircleOutline} style={{ position: 'absolute', bottom: '8px', right: '8px', fontSize: '1.5rem', color: 'var(--ion-color-secondary)' }} />
                                            </div>
                                            <div style={{ marginTop: '8px' }}>
                                                <h3 style={{ margin: 0, fontSize: '0.8rem', fontWeight: 'bold', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{track.title}</h3>
                                                <p style={{ margin: 0, fontSize: '0.7rem', color: 'var(--ion-color-medium)' }}>{track.artist}</p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </IonCol>
                    </IonRow>
                </IonGrid>

                <VideoPlayerModal
                    youtubeId={selectedVideo}
                    onDismiss={() => setSelectedVideo(null)}
                />
            </IonContent>
        </IonPage>
    );
};

export default Dashboard;
