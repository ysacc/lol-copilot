/**
 * AUTH TYPES
 */
export interface User {
    id: string;
    email: string;
    name?: string;
    avatar?: string;
}

export interface AuthResponse {
    user: User;
    accessToken: string;
    refreshToken: string;
}

/**
 * DASHBOARD TYPES
 */
export type Region = 'NA' | 'EUW' | 'EUNE' | 'LAN' | 'LAS' | 'KR' | 'BR' | 'JP' | 'OCE' | 'TR' | 'RU' | 'PH' | 'SG' | 'TH' | 'TW' | 'VN';

export interface ServerStatus {
    region: Region;
    status: 'online' | 'offline' | 'degraded';
    message?: string;
}

export interface ChampionRanking {
    id: string;
    name: string;
    winRate: number;
    pickRate: number;
    banRate: number;
    tier: 'S+' | 'S' | 'A' | 'B' | 'C' | 'D';
}

export interface NewsItem {
    id: string;
    title: string;
    summary: string;
    imageUrl: string;
    date: string;
    url: string;
}

export interface VideoItem {
    id: string;
    title: string;
    thumbnailUrl: string;
    duration: string;
    youtubeId: string;
}

export interface MusicTrack {
    id: string;
    title: string;
    artist: string;
    coverUrl: string;
    audioUrl?: string; // Optional if using YouTube
    youtubeId?: string;
    sourceType: 'audio' | 'youtube';
}

/**
 * CHAMPION TYPES
 */
export interface ChampionBase {
    id: string;
    key: string;
    name: string;
    title: string;
    blurb: string;
    info: {
        attack: number;
        defense: number;
        magic: number;
        difficulty: number;
    };
    image: {
        full: string;
        sprite: string;
        group: string;
        x: number;
        y: number;
        w: number;
        h: number;
    };
    tags: string[];
    partype: string;
}

export interface ChampionDetail extends ChampionBase {
    lore: string;
    spells: Spell[];
    passive: {
        name: string;
        description: string;
        image: { full: string };
    };
    stats: Record<string, number>;
}

export interface Spell {
    id: string;
    name: string;
    description: string;
    image: { full: string };
    cooldownBurn: string;
    costBurn: string;
}

/**
 * ITEM TYPES
 */
export interface Item {
    id: string;
    name: string;
    description: string;
    plaintext: string;
    image: { full: string };
    gold: {
        base: number;
        total: number;
        sell: number;
        purchasable: boolean;
    };
    tags: string[];
    stats: Record<string, number>;
    from?: string[];
    into?: string[];
}

/**
 * BUILD TYPES
 */
export interface SavedBuild {
    id: string;
    userId: string;
    championId: string;
    name: string;
    patch: string;
    role: 'TOP' | 'JNG' | 'MID' | 'ADC' | 'SUP';
    items: string[];
    primaryRunes: string[];
    secondaryRunes: string[];
    skillOrder: string[];
    createdAt: string;
}

/**
 * LEGACY/CHAT TYPES
 */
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
