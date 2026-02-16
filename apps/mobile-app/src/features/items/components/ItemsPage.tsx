import { useState, useMemo } from 'react';
import { IonContent, IonGrid, IonRow, IonCol, IonSearchbar, IonHeader, IonToolbar, IonTitle, IonPage, IonSegment, IonSegmentButton, IonLabel, IonImg } from '@ionic/react';
import { useQuery } from '@tanstack/react-query';
import { getItems } from '../services/itemService';
import ItemDetailModal from './ItemDetailModal';

const CATEGORIES = [
    { id: 'ALL', label: 'All' },
    { id: 'AttackDamage', label: 'Damage' },
    { id: 'SpellDamage', label: 'AP' },
    { id: 'Armor', label: 'Armor' },
    { id: 'SpellBlock', label: 'MR' },
    { id: 'Health', label: 'Health' },
    { id: 'Boots', label: 'Boots' },
];

const ItemsPage: React.FC = () => {
    const [search, setSearch] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('ALL');
    const [selectedItem, setSelectedItem] = useState<any | null>(null);

    const { data: items } = useQuery({
        queryKey: ['items'],
        queryFn: getItems,
    });

    const filtered = useMemo(() => {
        if (!items) return [];
        return Object.entries(items).filter(([_, item]: any) => {
            const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase());
            const isPurchasable = item.gold.purchasable;
            const isSummonersRift = item.maps && item.maps['11'] === true;
            const matchesCategory = selectedCategory === 'ALL' || (item.tags && item.tags.includes(selectedCategory));
            return matchesSearch && isPurchasable && isSummonersRift && matchesCategory;
        });
    }, [items, search, selectedCategory]);

    return (
        <IonPage>
            <IonHeader className="ion-no-border">
                <IonToolbar transparent>
                    <IonTitle style={{ fontWeight: '800', color: 'var(--ion-color-primary)' }}>EQUIPMENT</IonTitle>
                </IonToolbar>
                <IonToolbar transparent>
                    <IonSegment
                        value={selectedCategory}
                        onIonChange={e => setSelectedCategory(e.detail.value as string)}
                        scrollable
                        mode="md"
                        style={{ padding: '0 10px' }}
                    >
                        {CATEGORIES.map(cat => (
                            <IonSegmentButton key={cat.id} value={cat.id}>
                                <IonLabel style={{ fontSize: '0.65rem' }}>{cat.label}</IonLabel>
                            </IonSegmentButton>
                        ))}
                    </IonSegment>
                </IonToolbar>
            </IonHeader>
            <IonContent fullscreen>
                <IonSearchbar
                    value={search}
                    onIonInput={e => setSearch(e.detail.value!)}
                    placeholder="Search equipment..."
                    style={{ '--border-radius': '20px', '--background': 'rgba(255,255,255,0.05)' }}
                />

                <IonGrid className="ion-padding-horizontal">
                    <IonRow>
                        {filtered.map(([id, item]: any) => (
                            <IonCol size="4" size-md="3" size-lg="2" size-xl="1.5" key={id} style={{ padding: '4px' }}>
                                <div
                                    className="glass-panel"
                                    onClick={() => setSelectedItem(item)}
                                    style={{
                                        aspectRatio: '1/1',
                                        padding: '4px',
                                        borderRadius: '10px',
                                        overflow: 'hidden',
                                        cursor: 'pointer',
                                        border: '1px solid rgba(255,255,255,0.1)'
                                    }}
                                >
                                    <IonImg
                                        src={`https://ddragon.leagueoflegends.com/cdn/14.3.1/img/item/${item.image.full}`}
                                        style={{ width: '100%', height: '100%' }}
                                    />
                                </div>
                            </IonCol>
                        ))}
                    </IonRow>
                </IonGrid>

                <ItemDetailModal
                    item={selectedItem}
                    onDismiss={() => setSelectedItem(null)}
                />
            </IonContent>
        </IonPage>
    );
};

export default ItemsPage;
