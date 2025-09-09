import { initTRPC } from '@trpc/server';
import { createHTTPServer } from '@trpc/server/adapters/standalone';
import 'dotenv/config';
import cors from 'cors';
import superjson from 'superjson';
import { z } from 'zod';

// Import all schemas
import {
  createUserInputSchema,
  updateUserInputSchema,
  getUserByIdInputSchema,
  createRoleInputSchema,
  createUserRoleInputSchema,
  createCoachStudentRelationshipInputSchema,
  getStudentsByCoachIdInputSchema,
  createExerciseTypeInputSchema,
  createTrainingPlanInputSchema,
  updateTrainingPlanInputSchema,
  getTrainingPlansByUserIdInputSchema,
  createTemplateTrainingInputSchema,
  updateTemplateTrainingInputSchema,
  getTemplateTrainingsByPlanIdInputSchema,
  createTemplateExerciseInputSchema,
  updateTemplateExerciseInputSchema,
  getTemplateExercisesByTrainingIdInputSchema,
  createTemplateSetsInputSchema,
  updateTemplateSetsInputSchema,
  getTemplateSetsByExerciseIdInputSchema,
  createCompletedTrainingInputSchema,
  completeTrainingInputSchema,
  getCompletedTrainingsByUserIdInputSchema,
  createCompletedExerciseInputSchema,
  createCompletedSetsInputSchema,
  updateCompletedSetsInputSchema
} from './schema';

// Import all handlers
import { createUser, getUserById, updateUser, getUsers } from './handlers/user_handlers';
import { createRole, getRoles, assignUserRole, getUserRoles } from './handlers/role_handlers';
import { createCoachStudentRelationship, getStudentsByCoachId, getCoachesByStudentId, removeCoachStudentRelationship } from './handlers/coach_student_handlers';
import { createExerciseType, getExerciseTypes, getExerciseTypeById, getExerciseTypesByMuscleGroup } from './handlers/exercise_type_handlers';
import { createTrainingPlan, getTrainingPlansByUserId, getTrainingPlanById, updateTrainingPlan, deleteTrainingPlan } from './handlers/training_plan_handlers';
import { createTemplateTraining, getTemplateTrainingsByPlanId, getTemplateTrainingById, updateTemplateTraining, deleteTemplateTraining } from './handlers/template_training_handlers';
import { createTemplateExercise, getTemplateExercisesByTrainingId, getTemplateExerciseById, updateTemplateExercise, deleteTemplateExercise, reorderTemplateExercises } from './handlers/template_exercise_handlers';
import { createTemplateSets, getTemplateSetsByExerciseId, getTemplateSetsById, updateTemplateSets, deleteTemplateSets, createMultipleTemplateSets } from './handlers/template_sets_handlers';
import { createCompletedTraining, completeTraining, getCompletedTrainingsByUserId, getCompletedTrainingById, getActiveTrainingByUserId, deleteCompletedTraining } from './handlers/completed_training_handlers';
import { createCompletedExercise, getCompletedExercisesByTrainingId, getCompletedExerciseById, deleteCompletedExercise } from './handlers/completed_exercise_handlers';
import { createCompletedSets, getCompletedSetsByExerciseId, getCompletedSetsById, updateCompletedSets, deleteCompletedSets, createMultipleCompletedSets } from './handlers/completed_sets_handlers';

const t = initTRPC.create({
  transformer: superjson,
});

const publicProcedure = t.procedure;
const router = t.router;

const appRouter = router({
  // Health check
  healthcheck: publicProcedure.query(() => {
    return { status: 'ok', timestamp: new Date().toISOString() };
  }),

  // User operations
  createUser: publicProcedure
    .input(createUserInputSchema)
    .mutation(({ input }) => createUser(input)),
  
  getUserById: publicProcedure
    .input(getUserByIdInputSchema)
    .query(({ input }) => getUserById(input)),
  
  updateUser: publicProcedure
    .input(updateUserInputSchema)
    .mutation(({ input }) => updateUser(input)),
  
  getUsers: publicProcedure
    .query(() => getUsers()),

  // Role operations
  createRole: publicProcedure
    .input(createRoleInputSchema)
    .mutation(({ input }) => createRole(input)),
  
  getRoles: publicProcedure
    .query(() => getRoles()),
  
  assignUserRole: publicProcedure
    .input(createUserRoleInputSchema)
    .mutation(({ input }) => assignUserRole(input)),
  
  getUserRoles: publicProcedure
    .input(z.object({ userId: z.number() }))
    .query(({ input }) => getUserRoles(input.userId)),

  // Coach-Student relationships
  createCoachStudentRelationship: publicProcedure
    .input(createCoachStudentRelationshipInputSchema)
    .mutation(({ input }) => createCoachStudentRelationship(input)),
  
  getStudentsByCoachId: publicProcedure
    .input(getStudentsByCoachIdInputSchema)
    .query(({ input }) => getStudentsByCoachId(input)),
  
  getCoachesByStudentId: publicProcedure
    .input(z.object({ studentId: z.number() }))
    .query(({ input }) => getCoachesByStudentId(input.studentId)),
  
  removeCoachStudentRelationship: publicProcedure
    .input(z.object({ coachId: z.number(), studentId: z.number() }))
    .mutation(({ input }) => removeCoachStudentRelationship(input.coachId, input.studentId)),

  // Exercise Type operations
  createExerciseType: publicProcedure
    .input(createExerciseTypeInputSchema)
    .mutation(({ input }) => createExerciseType(input)),
  
  getExerciseTypes: publicProcedure
    .query(() => getExerciseTypes()),
  
  getExerciseTypeById: publicProcedure
    .input(z.object({ id: z.number() }))
    .query(({ input }) => getExerciseTypeById(input.id)),
  
  getExerciseTypesByMuscleGroup: publicProcedure
    .input(z.object({ muscleGroup: z.string() }))
    .query(({ input }) => getExerciseTypesByMuscleGroup(input.muscleGroup)),

  // Training Plan operations
  createTrainingPlan: publicProcedure
    .input(createTrainingPlanInputSchema)
    .mutation(({ input }) => createTrainingPlan(input)),
  
  getTrainingPlansByUserId: publicProcedure
    .input(getTrainingPlansByUserIdInputSchema)
    .query(({ input }) => getTrainingPlansByUserId(input)),
  
  getTrainingPlanById: publicProcedure
    .input(z.object({ id: z.number() }))
    .query(({ input }) => getTrainingPlanById(input.id)),
  
  updateTrainingPlan: publicProcedure
    .input(updateTrainingPlanInputSchema)
    .mutation(({ input }) => updateTrainingPlan(input)),
  
  deleteTrainingPlan: publicProcedure
    .input(z.object({ id: z.number() }))
    .mutation(({ input }) => deleteTrainingPlan(input.id)),

  // Template Training operations
  createTemplateTraining: publicProcedure
    .input(createTemplateTrainingInputSchema)
    .mutation(({ input }) => createTemplateTraining(input)),
  
  getTemplateTrainingsByPlanId: publicProcedure
    .input(getTemplateTrainingsByPlanIdInputSchema)
    .query(({ input }) => getTemplateTrainingsByPlanId(input)),
  
  getTemplateTrainingById: publicProcedure
    .input(z.object({ id: z.number() }))
    .query(({ input }) => getTemplateTrainingById(input.id)),
  
  updateTemplateTraining: publicProcedure
    .input(updateTemplateTrainingInputSchema)
    .mutation(({ input }) => updateTemplateTraining(input)),
  
  deleteTemplateTraining: publicProcedure
    .input(z.object({ id: z.number() }))
    .mutation(({ input }) => deleteTemplateTraining(input.id)),

  // Template Exercise operations
  createTemplateExercise: publicProcedure
    .input(createTemplateExerciseInputSchema)
    .mutation(({ input }) => createTemplateExercise(input)),
  
  getTemplateExercisesByTrainingId: publicProcedure
    .input(getTemplateExercisesByTrainingIdInputSchema)
    .query(({ input }) => getTemplateExercisesByTrainingId(input)),
  
  getTemplateExerciseById: publicProcedure
    .input(z.object({ id: z.number() }))
    .query(({ input }) => getTemplateExerciseById(input.id)),
  
  updateTemplateExercise: publicProcedure
    .input(updateTemplateExerciseInputSchema)
    .mutation(({ input }) => updateTemplateExercise(input)),
  
  deleteTemplateExercise: publicProcedure
    .input(z.object({ id: z.number() }))
    .mutation(({ input }) => deleteTemplateExercise(input.id)),
  
  reorderTemplateExercises: publicProcedure
    .input(z.object({ templateTrainingId: z.number(), exerciseIds: z.array(z.number()) }))
    .mutation(({ input }) => reorderTemplateExercises(input.templateTrainingId, input.exerciseIds)),

  // Template Sets operations
  createTemplateSets: publicProcedure
    .input(createTemplateSetsInputSchema)
    .mutation(({ input }) => createTemplateSets(input)),
  
  getTemplateSetsByExerciseId: publicProcedure
    .input(getTemplateSetsByExerciseIdInputSchema)
    .query(({ input }) => getTemplateSetsByExerciseId(input)),
  
  getTemplateSetsById: publicProcedure
    .input(z.object({ id: z.number() }))
    .query(({ input }) => getTemplateSetsById(input.id)),
  
  updateTemplateSets: publicProcedure
    .input(updateTemplateSetsInputSchema)
    .mutation(({ input }) => updateTemplateSets(input)),
  
  deleteTemplateSets: publicProcedure
    .input(z.object({ id: z.number() }))
    .mutation(({ input }) => deleteTemplateSets(input.id)),
  
  createMultipleTemplateSets: publicProcedure
    .input(z.object({
      templateExerciseId: z.number(),
      sets: z.array(z.object({
        set_number: z.number(),
        reps: z.number(),
        weight: z.number()
      }))
    }))
    .mutation(({ input }) => createMultipleTemplateSets(input.templateExerciseId, input.sets)),

  // Completed Training operations
  createCompletedTraining: publicProcedure
    .input(createCompletedTrainingInputSchema)
    .mutation(({ input }) => createCompletedTraining(input)),
  
  completeTraining: publicProcedure
    .input(completeTrainingInputSchema)
    .mutation(({ input }) => completeTraining(input)),
  
  getCompletedTrainingsByUserId: publicProcedure
    .input(getCompletedTrainingsByUserIdInputSchema)
    .query(({ input }) => getCompletedTrainingsByUserId(input)),
  
  getCompletedTrainingById: publicProcedure
    .input(z.object({ id: z.number() }))
    .query(({ input }) => getCompletedTrainingById(input.id)),
  
  getActiveTrainingByUserId: publicProcedure
    .input(z.object({ userId: z.number() }))
    .query(({ input }) => getActiveTrainingByUserId(input.userId)),
  
  deleteCompletedTraining: publicProcedure
    .input(z.object({ id: z.number() }))
    .mutation(({ input }) => deleteCompletedTraining(input.id)),

  // Completed Exercise operations
  createCompletedExercise: publicProcedure
    .input(createCompletedExerciseInputSchema)
    .mutation(({ input }) => createCompletedExercise(input)),
  
  getCompletedExercisesByTrainingId: publicProcedure
    .input(z.object({ completedTrainingId: z.number() }))
    .query(({ input }) => getCompletedExercisesByTrainingId(input.completedTrainingId)),
  
  getCompletedExerciseById: publicProcedure
    .input(z.object({ id: z.number() }))
    .query(({ input }) => getCompletedExerciseById(input.id)),
  
  deleteCompletedExercise: publicProcedure
    .input(z.object({ id: z.number() }))
    .mutation(({ input }) => deleteCompletedExercise(input.id)),

  // Completed Sets operations
  createCompletedSets: publicProcedure
    .input(createCompletedSetsInputSchema)
    .mutation(({ input }) => createCompletedSets(input)),
  
  getCompletedSetsByExerciseId: publicProcedure
    .input(z.object({ completedExerciseId: z.number() }))
    .query(({ input }) => getCompletedSetsByExerciseId(input.completedExerciseId)),
  
  getCompletedSetsById: publicProcedure
    .input(z.object({ id: z.number() }))
    .query(({ input }) => getCompletedSetsById(input.id)),
  
  updateCompletedSets: publicProcedure
    .input(updateCompletedSetsInputSchema)
    .mutation(({ input }) => updateCompletedSets(input)),
  
  deleteCompletedSets: publicProcedure
    .input(z.object({ id: z.number() }))
    .mutation(({ input }) => deleteCompletedSets(input.id)),
  
  createMultipleCompletedSets: publicProcedure
    .input(z.object({
      completedExerciseId: z.number(),
      sets: z.array(z.object({
        set_number: z.number(),
        reps: z.number(),
        weight: z.number()
      }))
    }))
    .mutation(({ input }) => createMultipleCompletedSets(input.completedExerciseId, input.sets)),
});

export type AppRouter = typeof appRouter;

async function start() {
  const port = process.env['SERVER_PORT'] || 2022;
  const server = createHTTPServer({
    middleware: (req, res, next) => {
      cors()(req, res, next);
    },
    router: appRouter,
    createContext() {
      return {};
    },
  });
  server.listen(port);
  console.log(`TRPC server listening at port: ${port}`);
}

start();