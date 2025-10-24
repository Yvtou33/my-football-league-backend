import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TeamsModule } from './teams/teams.module';
import { PlayersModule } from './players/players.module';
import { TournamentsModule } from './tournaments/tournaments.module';
import { MatchesModule } from './matches/matches.module';
import { PrismaService } from './prisma/prisma.service';

@Module({
  imports: [TeamsModule, PlayersModule, TournamentsModule, MatchesModule],
  controllers: [AppController],
  providers: [AppService, PrismaService],
})
export class AppModule {}
