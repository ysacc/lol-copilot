export type CardType = 'champion' | 'build' | 'patch' | 'item' | 'runes';

export interface ICard {
    type: CardType;
    title: string;
    image?: string;
    summary?: string;
    data: any;
}

export interface IChatResponse {
    answer: string;
    cards: ICard[];
    meta: {
        intent: string;
        entities: Record<string, any>;
        patch: string;
        sources: string[];
    };
}

export interface IChampionCard extends ICard {
    type: 'champion';
    data: {
        id: string;
        name: string;
        roles: string[];
        difficulty: number;
        description: string;
    };
}

export interface IBuildCard extends ICard {
    type: 'build';
    data: {
        title: string;
        items: string[];
        runes: string[];
        notes: string;
    };
}
