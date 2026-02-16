import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { OpenAI } from 'openai';
import { DDragonService } from '../ddragon/ddragon.service';
import type { IChatResponse } from '../types';

@Injectable()
export class ChatService {
  private readonly logger = new Logger(ChatService.name);
  private openai: OpenAI;

  constructor(
    private readonly configService: ConfigService,
    private readonly ddragonService: DDragonService,
  ) {
    this.openai = new OpenAI({
      apiKey: this.configService.get<string>('OPENAI_API_KEY'),
    });
  }

  async processMessage(message: string): Promise<IChatResponse> {
    const systemPrompt = `
      Eres "LoL Copilot", un asistente experto en League of Legends. 
      Habla como un jugador experimentado: directo, amigable, usa jerga (build, lane, matchup, spike, throw, ahead), pero NUNCA seas tóxico.
      Tu objetivo es ayudar al usuario a mejorar y responder dudas de lore, mecánicas o estrategia.
      
      Debes responder en formato JSON estrictamente siguiendo esta interfaz:
      {
        "answer": "tu respuesta en texto coloquial",
        "cards": [],
        "meta": { "intent": "INTENT_NAME", "entities": {}, "patch": "actual", "sources": [] }
      }
      
      Intents permitidos: CHAMPION_INFO, BUILD_RECOMMENDATION, LORE_QUERY, ABILITY_EXPLAIN, GENERAL_HELP.
    `;

    try {
      let content = '';
      try {
        const completion = await this.openai.chat.completions.create({
          model: 'gpt-4o',
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: message },
          ],
          response_format: { type: 'json_object' },
        });
        content = completion.choices[0].message.content || '{}';
      } catch (aiError: any) {
        this.logger.warn(
          'OpenAI failed, using rule-based motor...',
          aiError?.message,
        );

        const normalized = message.toLowerCase();
        const champions = (await this.ddragonService.getChampions()) as any;
        const champIds = Object.keys(champions);

        // Buscar todos los campeones mencionados
        const foundChamps: string[] = [];
        for (const id of champIds) {
          const name = champions[id].name.toLowerCase();
          // Caso especial para Fiddlesticks (Riot usa Fiddlesticks como ID)
          const searchTerms = [name, id.toLowerCase()];
          if (id === 'Fiddlesticks') searchTerms.push('fidlestick', 'fiddle');

          if (searchTerms.some((term) => normalized.includes(term))) {
            foundChamps.push(id);
          }
        }

        if (foundChamps.length > 0) {
          content = JSON.stringify({
            answer: `¡Claro! He detectado que hablas de ${foundChamps.join(', ')}. Aquí tienes los detalles.`,
            cards: [],
            meta: {
              intent: 'CHAMPION_INFO',
              entities: { champions: foundChamps },
              patch: this.ddragonService.getCurrentVersion(),
              sources: [],
            },
          });
        } else if (
          normalized.includes('hola') ||
          normalized.includes('quien eres')
        ) {
          content = JSON.stringify({
            answer:
              '¡Hola! Soy tu Copilot de LoL. Ahora mismo mi sensor de IA está algo saturado, pero puedo darte info de cualquier campeón si me dices su nombre.',
            cards: [],
            meta: {
              intent: 'GENERAL_HELP',
              entities: {},
              patch: this.ddragonService.getCurrentVersion(),
              sources: [],
            },
          });
        } else {
          throw aiError;
        }
      }

      const response = JSON.parse(content) as IChatResponse;

      // Process multiple champions if present, otherwise single champion
      const champions =
        (response.meta.entities as any).champions ||
        (response.meta.entities.champion
          ? [response.meta.entities.champion]
          : []);

      for (const championId of champions) {
        const champData = (await this.ddragonService.getChampionDetails(
          String(championId),
        )) as any;

        if (champData) {
          response.cards.push({
            type: 'champion',
            title: String(champData.name),
            summary: String(champData.title),
            image: `https://ddragon.leagueoflegends.com/cdn/img/champion/splash/${String(champData.id)}_0.jpg`,
            data: champData,
          });
        }
      }

      return response;
    } catch (error) {
      this.logger.error('Error processing AI chat', error);
      return {
        answer: 'Uff, se me lagueó el cerebro. Dame un toque y reintento.',
        cards: [],
        meta: {
          intent: 'ERROR',
          entities: {},
          patch: this.ddragonService.getCurrentVersion(),
          sources: [],
        },
      };
    }
  }
}
