import { useState, useMemo } from 'react';
import { IonContent, IonGrid, IonRow, IonCol, IonSearchbar, IonHeader, IonToolbar, IonTitle, IonPage, IonSegment, IonSegmentButton, IonLabel, IonText } from '@ionic/react';
import { useQuery } from '@tanstack/react-query';
import { getChampions } from '../services/championService';
import ChampionDetailModal from './ChampionDetailModal';

const ROLES = [
    { id: 'ALL', label: 'All' },
    { id: 'Assassin', label: 'Assassins' },
    { id: 'Fighter', label: 'Fighters' },
    { id: 'Mage', label: 'Mages' },
    { id: 'Marksman', label: 'Marksmen' },
    { id: 'Support', label: 'Supports' },
    { id: 'Tank', label: 'Tanks' },
];

const ChampionsPage: React.FC = () => {
    const [search, setSearch] = useState('');
    const [selectedRole, setSelectedRole] = useState('ALL');
    const [selectedChampId, setSelectedChampId] = useState<string | null>(null);

    const { data: champions } = useQuery({
        queryKey: ['champions'],
        queryFn: getChampions,
        staleTime: 3600000,
    });

    const filtered = useMemo(() => {
        if (!champions) return [];
        return champions.filter((c: any) => {
            const matchesSearch = c.name.toLowerCase().includes(search.toLowerCase());
            const matchesRole = selectedRole === 'ALL' || (c.tags && c.tags.includes(selectedRole));
            return matchesSearch && matchesRole;
        });
    }, [champions, search, selectedRole]);

    return (
        <IonPage>
            <IonHeader className="ion-no-border">
                <IonToolbar style={{ '--background': 'transparent' }}>
                    <IonTitle style={{ fontWeight: '800', color: 'var(--ion-color-secondary)' }}>CHAMPIONS</IonTitle>
                </IonToolbar>
                <IonToolbar style={{ '--background': 'transparent' }}>
                    <IonSegment
                        value={selectedRole}
                        onIonChange={e => setSelectedRole(e.detail.value as string)}
                        scrollable
                        mode="md"
                        style={{ padding: '0 10px' }}
                    >
                        {ROLES.map(role => (
                            <IonSegmentButton key={role.id} value={role.id} style={{ minWidth: '80px' }}>
                                <IonLabel style={{ fontSize: '0.65rem' }}>{role.label}</IonLabel>
                            </IonSegmentButton>
                        ))}
                    </IonSegment>
                </IonToolbar>
            </IonHeader>
            <IonContent fullscreen>
                <IonSearchbar
                    value={search}
                    onIonInput={(e) => setSearch(e.detail.value!)}
                    placeholder="Find your champion..."
                    className="custom-search"
                    style={{ '--border-radius': '20px', '--background': 'rgba(255,255,255,0.05)' }}
                />

                <IonGrid className="ion-padding-horizontal">
                    <IonRow>
                        {filtered?.map((champ: any) => (
                            <IonCol size="6" size-md="4" size-lg="3" size-xl="2" key={champ.id} style={{ padding: '4px' }}>
                                <div
                                    onClick={() => setSelectedChampId(champ.id)}
                                    className="glass-panel neon-card"
                                    style={{
                                        borderRadius: '12px',
                                        overflow: 'hidden',
                                        cursor: 'pointer',
                                        transition: 'transform 0.2s ease',
                                        aspectRatio: '1/1.4',
                                        position: 'relative'
                                    }}
                                >
                                    <img
                                        src={`https://ddragon.leagueoflegends.com/cdn/14.3.1/img/champion/${champ.image.full}`}
                                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                        alt={champ.name}
                                    />
                                    <div style={{
                                        position: 'absolute',
                                        bottom: 0,
                                        left: 0,
                                        width: '100%',
                                        background: 'linear-gradient(to top, rgba(0,0,0,0.9) 0%, transparent 100%)',
                                        padding: '8px 4px',
                                        textAlign: 'center'
                                    }}>
                                        <IonText color="primary">
                                            <h3 style={{ margin: 0, fontSize: '0.65rem', fontWeight: 'bold', textTransform: 'uppercase' }}>{champ.name}</h3>
                                        </IonText>
                                    </div>
                                </div>
                            </IonCol>
                        ))}
                    </IonRow>
                </IonGrid>

                <ChampionDetailModal
                    championId={selectedChampId}
                    onDismiss={() => setSelectedChampId(null)}
                />
            </IonContent>
        </IonPage>
    );
};

export default ChampionsPage;
