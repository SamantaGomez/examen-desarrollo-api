import express from 'express';

import { MemberRepository } from './modules/members/ports/MemberRepository';
import { InMemoryMemberRepository } from './modules/members/adapters/persistence/InMemoryMemberRepository';
import { MemberService } from './modules/members/application/MemberService';
import { createMemberRouter } from './modules/members/adapters/http/memberRoutes';

import {
  errorHandler,
  notFoundHandler
} from './shared/httpErrorHandlers';

const app = express();

app.use(express.json());

// Repository
const memberRepository: MemberRepository =
  new InMemoryMemberRepository();

console.log('Members adapter: memory');

// Application service
const memberService = new MemberService(memberRepository);

// HTTP routes
app.use('/members', createMemberRouter(memberService));

// Shared error handlers
app.use(notFoundHandler);
app.use(errorHandler);

export default app;