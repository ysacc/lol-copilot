import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { ConfigService } from '@nestjs/config';
import { firstValueFrom } from 'rxjs';
import NodeCache from 'node-cache';

@Injectable()
export class DDragonService implements OnModuleInit {
  private readonly logger = new Logger(DDragonService.name);
  private readonly cache: NodeCache;
  private version: string;
  private baseUrl = 'https://ddragon.leagueoflegends.com';

  constructor(
    private readonly httpService: HttpService,
    private readonly configService: ConfigService,
  ) {
    const ttl =
      this.configService.get<number>('DDRAGON_DATA_TTL_DAYS', 7) * 24 * 60 * 60;
    this.cache = new NodeCache({ stdTTL: ttl });
  }

  async onModuleInit() {
    await this.updateVersion();
  }

  private async updateVersion() {
    try {
      const response = await firstValueFrom(
        this.httpService.get<string[]>(`${this.baseUrl}/api/versions.json`),
      );
      this.version = response.data[0];
      this.logger.log(`Data Dragon version updated to: ${this.version}`);
    } catch (error) {
      this.logger.error('Failed to update Data Dragon version', error);
      this.version = '14.2.1'; // Fallback
    }
  }

  async getChampions() {
    const cacheKey = `champions_${this.version}`;
    let data = this.cache.get(cacheKey);
    if (!data) {
      const response = await firstValueFrom(
        this.httpService.get(
          `${this.baseUrl}/cdn/${this.version}/data/es_ES/champion.json`,
        ),
      );
      data = response.data.data;
      this.cache.set(cacheKey, data);
    }
    return data;
  }

  async getChampionDetails(id: string) {
    const cacheKey = `champion_${id}_${this.version}`;
    let data = this.cache.get(cacheKey);
    if (!data) {
      const response = await firstValueFrom(
        this.httpService.get(
          `${this.baseUrl}/cdn/${this.version}/data/es_ES/champion/${id}.json`,
        ),
      );
      data = response.data.data[id];
      this.cache.set(cacheKey, data);
    }
    return data;
  }

  async getItems() {
    const cacheKey = `items_${this.version}`;
    let data = this.cache.get(cacheKey);
    if (!data) {
      const response = await firstValueFrom(
        this.httpService.get(
          `${this.baseUrl}/cdn/${this.version}/data/es_ES/item.json`,
        ),
      );
      data = response.data.data;
      this.cache.set(cacheKey, data);
    }
    return data;
  }

  getCurrentVersion() {
    return this.version;
  }
}
