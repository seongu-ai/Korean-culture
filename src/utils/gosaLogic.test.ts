import test from 'node:test';
import assert from 'node:assert/strict';
import { ENGLISH_EXPRESSIONS, QUIZ_QUESTIONS, STORY_CARDS } from '../data/gosaContent';
import {
  buildShareSummary,
  calculateQuizScore,
  createInitialQuizState,
  evaluateSwipeDelta,
  getScoreMessage,
  resolveInitialScreen,
  stepStoryCard,
  submitQuizAnswer,
} from './gosaLogic';

test('resolveInitialScreen honors ?autostart=1', () => {
  assert.equal(resolveInitialScreen(''), 'start');
  assert.equal(resolveInitialScreen('?autostart=1'), 'story');
  assert.equal(resolveInitialScreen('?foo=bar&autostart=1'), 'story');
});

test('story card navigation and swipe thresholds stay within bounds', () => {
  assert.equal(STORY_CARDS.length, 4);
  assert.equal(stepStoryCard(0, 'prev'), 0);
  assert.equal(stepStoryCard(0, 'next'), 1);
  assert.equal(stepStoryCard(3, 'next'), 3);
  assert.equal(stepStoryCard(3, 'prev'), 2);

  assert.equal(evaluateSwipeDelta(-60), 'next');
  assert.equal(evaluateSwipeDelta(60), 'prev');
  assert.equal(evaluateSwipeDelta(-20), null);
  assert.equal(evaluateSwipeDelta(15), null);
});

test('quiz scoring evaluates 5 Myth or Fact questions accurately and prevents re-answering', () => {
  assert.equal(QUIZ_QUESTIONS.length, 5);
  let state = createInitialQuizState();

  QUIZ_QUESTIONS.forEach((question, index) => {
    state = submitQuizAnswer(state, index, question.answer);
  });

  // Attempting to overwrite Q1 answer should be ignored
  const wrongAnswer = QUIZ_QUESTIONS[0].answer === 'fact' ? 'myth' : 'fact';
  state = submitQuizAnswer(state, 0, wrongAnswer);

  const score = calculateQuizScore(state);
  assert.equal(score.correct, 5);
  assert.equal(score.answered, 5);
  assert.equal(score.total, 5);
  assert.equal(getScoreMessage(5, 5).headline, 'Master of Gosa Secrets');
});

test('all three English expressions match the required exact phrasing', () => {
  assert.equal(ENGLISH_EXPRESSIONS.length, 3);

  assert.deepEqual(
    {
      expression: ENGLISH_EXPRESSIONS[0].expression,
      meaning: ENGLISH_EXPRESSIONS[0].meaning,
      example: ENGLISH_EXPRESSIONS[0].example,
    },
    {
      expression: 'An old wives’ tale',
      meaning: 'A traditional belief that may not be based on facts',
      example:
        'Some people believe that putting money in a pig’s mouth brings good luck, but it may be an old wives’ tale.',
    },
  );

  assert.deepEqual(
    {
      expression: ENGLISH_EXPRESSIONS[1].expression,
      meaning: ENGLISH_EXPRESSIONS[1].meaning,
      example: ENGLISH_EXPRESSIONS[1].example,
    },
    {
      expression: 'Knock on wood',
      meaning: 'To say or do something to avoid bad luck after mentioning good fortune',
      example: 'We hope our new business will be successful. Knock on wood!',
    },
  );

  assert.deepEqual(
    {
      expression: ENGLISH_EXPRESSIONS[2].expression,
      meaning: ENGLISH_EXPRESSIONS[2].meaning,
      example: ENGLISH_EXPRESSIONS[2].example,
    },
    {
      expression: 'Take it with a grain of salt',
      meaning: 'To not completely believe something because it may not be true',
      example: 'You should take some stories about the origin of Gosa with a grain of salt.',
    },
  );
});

test('share summary includes quiz score and exact expressions', () => {
  const summary = buildShareSummary(4, 5);
  assert.match(summary, /4\/5/);
  assert.match(summary, /An old wives’ tale/);
  assert.match(summary, /Knock on wood/);
  assert.match(summary, /Take it with a grain of salt/);
});
