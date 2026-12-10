import assert from 'node:assert/strict';
import test from 'node:test';
import { computeTrackProgress, getTaskBrief, SEED_TASKS, SEED_TRACKS } from '../data/catalog';
import type { Submission } from '../types/dotrack';

test('catalog contains all 7 tracks and 56 real-world tasks (8 per track)', () => {
  assert.equal(SEED_TRACKS.length, 7);
  assert.equal(SEED_TASKS.length, 56);
  for (const track of SEED_TRACKS) {
    const count = SEED_TASKS.filter((t) => t.trackId === track.id).length;
    assert.equal(count, 8, `Expected 8 tasks for ${track.id}, got ${count}`);
  }
});

test('every one of the 56 tasks hydrates a complete brief with 100% rubric weight', () => {
  for (const task of SEED_TASKS) {
    const track = SEED_TRACKS.find((tr) => tr.id === task.trackId);
    const brief = getTaskBrief(task, track);
    assert.ok(brief.docId.startsWith('DT-'), `Invalid docId for ${task.id}`);
    assert.ok(brief.objectives.length >= 3, `Expected >=3 objectives for ${task.id}`);
    assert.ok(brief.steps.length >= 5, `Expected >=5 steps for ${task.id}`);
    assert.ok(brief.deliverables.length >= 3, `Expected >=3 deliverables for ${task.id}`);
    const totalWeight = brief.rubric.reduce((sum, r) => sum + r.weight, 0);
    assert.equal(totalWeight, 100, `Expected rubric total 100% for ${task.id}, got ${totalWeight}`);
  }
});

test('computeTrackProgress merges personal checklist and mentor-approved submissions accurately', () => {
  const submissions: Submission[] = [
    {
      id: 'u1_da-1',
      userId: 'u1',
      userName: 'Yousef Madin',
      userEmail: 'yousef@gmail.com',
      trackId: 'data-analysis',
      trackTitle: 'Data Analysis',
      taskId: 'da-1',
      taskOrder: 1,
      taskTitle: 'E-Commerce Revenue & Cohort Analytics',
      githubUrl: 'https://github.com/user/repo',
      demoUrl: '',
      notes: '',
      status: 'approved',
      adminFeedback: 'Great work',
    },
    {
      id: 'u1_da-2',
      userId: 'u1',
      userName: 'Yousef Madin',
      userEmail: 'yousef@gmail.com',
      trackId: 'data-analysis',
      trackTitle: 'Data Analysis',
      taskId: 'da-2',
      taskOrder: 2,
      taskTitle: 'Healthcare Readmission KPI Dashboard',
      githubUrl: 'https://github.com/user/repo2',
      demoUrl: '',
      notes: '',
      status: 'pending',
      adminFeedback: '',
    },
  ];

  // da-1 approved + da-3 checked manually => 2 out of 8 = 25%
  const summary = computeTrackProgress('data-analysis', SEED_TASKS, ['da-3'], submissions);
  assert.equal(summary.totalTasks, 8);
  assert.equal(summary.completedChecklist, 1);
  assert.equal(summary.submittedCount, 2);
  assert.equal(summary.approvedCount, 1);
  assert.equal(summary.percentComplete, 25);
});
