import express from 'express';

import { MemberRepository } from './modules/members/ports/MemberRepository';
import { InMemoryMemberRepository } from './modules/members/adapters/persistence/InMemoryMemberRepository';
import { PostgresMemberRepository } from './modules/members/adapters/persistence/PostgresMemberRepository';
import { MemberService } from './modules/members/application/MemberService';
import { createMemberRouter } from './modules/members/adapters/http/memberRoutes';

import { createPostgresPool } from './shared/database/postgresPool';

import {
  errorHandler,
  notFoundHandler
} from './shared/httpErrorHandlers';

const app = express();

app.use(express.json());

// Adapter selection
const usePostgres =
  process.env.MEMBERS_ADAPTER === 'sql' &&
  Boolean(process.env.DATABASE_URL);

const memberRepository: MemberRepository = usePostgres
  ? new PostgresMemberRepository(
      createPostgresPool(process.env.DATABASE_URL!)
    )
  : new InMemoryMemberRepository();

console.log(
  `Members adapter: ${usePostgres ? 'sql' : 'memory'}`
);

// Application service
const memberService = new MemberService(memberRepository);

// HTTP routes
app.use('/members', createMemberRouter(memberService));

// Shared error handlers
app.use(notFoundHandler);
app.use(errorHandler);

export default app;