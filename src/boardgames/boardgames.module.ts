import { Module } from '@nestjs/common';
import { BoardgamesService } from './boardgames.service.js';
import { BoardgamesController } from './boardgames.controller.js';
import { PrismaModule } from '../prisma/prisma.module.js';

@Module({
  imports: [PrismaModule],
  controllers: [BoardgamesController],
  providers: [BoardgamesService],
})
export class BoardgamesModule {}
