import axios from 'axios';

const DDRAGON_BASE = 'https://ddragon.leagueoflegends.com/cdn/14.3.1/data/en_US';

export const getItems = async () => {
    const { data } = await axios.get(`${DDRAGON_BASE}/item.json`);
    return data.data;
};
