import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { DDragonService } from './ddragon.service';

@Module({
  imports: [HttpModule],
  providers: [DDragonService],
  exports: [DDragonService],
})
export class DDragonModule {}
