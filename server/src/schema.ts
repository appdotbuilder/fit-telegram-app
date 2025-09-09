import { z } from 'zod';

// User schema
export const userSchema = z.object({
  id: z.number(),
  first_name: z.string(),
  created_at: z.coerce.date()
});

export type User = z.infer<typeof userSchema>;

// Role schema
export const roleSchema = z.object({
  id: z.number(),
  name: z.string()
});

export type Role = z.infer<typeof roleSchema>;

// User roles schema (junction table)
export const userRoleSchema = z.object({
  id: z.number(),
  user_id: z.number(),
  role_id: z.number()
});

export type UserRole = z.infer<typeof userRoleSchema>;

// Coach-student relationship schema
export const coachStudentRelationshipSchema = z.object({
  id: z.number(),
  coach_id: z.number(),
  student_id: z.number(),
  created_at: z.coerce.date()
});

export type CoachStudentRelationship = z.infer<typeof coachStudentRelationshipSchema>;

// Exercise type schema
export const exerciseTypeSchema = z.object({
  id: z.number(),
  name: z.string(),
  muscle_group: z.string().nullable(),
  description: z.string().nullable()
});

export type ExerciseType = z.infer<typeof exerciseTypeSchema>;

// Training plan schema
export const trainingPlanSchema = z.object({
  id: z.number(),
  user_id: z.number(),
  name: z.string(),
  description: z.string().nullable(),
  created_at: z.coerce.date()
});

export type TrainingPlan = z.infer<typeof trainingPlanSchema>;

// Template training schema
export const templateTrainingSchema = z.object({
  id: z.number(),
  training_plan_id: z.number(),
  name: z.string(),
  description: z.string().nullable(),
  created_at: z.coerce.date()
});

export type TemplateTraining = z.infer<typeof templateTrainingSchema>;

// Template exercise schema
export const templateExerciseSchema = z.object({
  id: z.number(),
  template_training_id: z.number(),
  exercise_type_id: z.number(),
  description: z.string().nullable(),
  order_index: z.number().int()
});

export type TemplateExercise = z.infer<typeof templateExerciseSchema>;

// Template sets schema
export const templateSetsSchema = z.object({
  id: z.number(),
  template_exercise_id: z.number(),
  set_number: z.number().int(),
  reps: z.number().int(),
  weight: z.number()
});

export type TemplateSets = z.infer<typeof templateSetsSchema>;

// Completed training schema
export const completedTrainingSchema = z.object({
  id: z.number(),
  user_id: z.number(),
  template_training_id: z.number(),
  started_at: z.coerce.date(),
  completed_at: z.coerce.date().nullable()
});

export type CompletedTraining = z.infer<typeof completedTrainingSchema>;

// Completed exercise schema
export const completedExerciseSchema = z.object({
  id: z.number(),
  completed_training_id: z.number(),
  template_exercise_id: z.number()
});

export type CompletedExercise = z.infer<typeof completedExerciseSchema>;

// Completed sets schema
export const completedSetsSchema = z.object({
  id: z.number(),
  completed_exercise_id: z.number(),
  set_number: z.number().int(),
  reps: z.number().int(),
  weight: z.number()
});

export type CompletedSets = z.infer<typeof completedSetsSchema>;

// Input schemas for creating entities

export const createUserInputSchema = z.object({
  first_name: z.string().min(1)
});

export type CreateUserInput = z.infer<typeof createUserInputSchema>;

export const createRoleInputSchema = z.object({
  name: z.string().min(1)
});

export type CreateRoleInput = z.infer<typeof createRoleInputSchema>;

export const createUserRoleInputSchema = z.object({
  user_id: z.number(),
  role_id: z.number()
});

export type CreateUserRoleInput = z.infer<typeof createUserRoleInputSchema>;

export const createCoachStudentRelationshipInputSchema = z.object({
  coach_id: z.number(),
  student_id: z.number()
});

export type CreateCoachStudentRelationshipInput = z.infer<typeof createCoachStudentRelationshipInputSchema>;

export const createExerciseTypeInputSchema = z.object({
  name: z.string().min(1),
  muscle_group: z.string().nullable(),
  description: z.string().nullable()
});

export type CreateExerciseTypeInput = z.infer<typeof createExerciseTypeInputSchema>;

export const createTrainingPlanInputSchema = z.object({
  user_id: z.number(),
  name: z.string().min(1),
  description: z.string().nullable()
});

export type CreateTrainingPlanInput = z.infer<typeof createTrainingPlanInputSchema>;

export const createTemplateTrainingInputSchema = z.object({
  training_plan_id: z.number(),
  name: z.string().min(1),
  description: z.string().nullable()
});

export type CreateTemplateTrainingInput = z.infer<typeof createTemplateTrainingInputSchema>;

export const createTemplateExerciseInputSchema = z.object({
  template_training_id: z.number(),
  exercise_type_id: z.number(),
  description: z.string().nullable(),
  order_index: z.number().int().nonnegative()
});

export type CreateTemplateExerciseInput = z.infer<typeof createTemplateExerciseInputSchema>;

export const createTemplateSetsInputSchema = z.object({
  template_exercise_id: z.number(),
  set_number: z.number().int().positive(),
  reps: z.number().int().positive(),
  weight: z.number().nonnegative()
});

export type CreateTemplateSetsInput = z.infer<typeof createTemplateSetsInputSchema>;

export const createCompletedTrainingInputSchema = z.object({
  user_id: z.number(),
  template_training_id: z.number(),
  started_at: z.coerce.date()
});

export type CreateCompletedTrainingInput = z.infer<typeof createCompletedTrainingInputSchema>;

export const createCompletedExerciseInputSchema = z.object({
  completed_training_id: z.number(),
  template_exercise_id: z.number()
});

export type CreateCompletedExerciseInput = z.infer<typeof createCompletedExerciseInputSchema>;

export const createCompletedSetsInputSchema = z.object({
  completed_exercise_id: z.number(),
  set_number: z.number().int().positive(),
  reps: z.number().int().nonnegative(),
  weight: z.number().nonnegative()
});

export type CreateCompletedSetsInput = z.infer<typeof createCompletedSetsInputSchema>;

// Update schemas

export const updateUserInputSchema = z.object({
  id: z.number(),
  first_name: z.string().min(1).optional()
});

export type UpdateUserInput = z.infer<typeof updateUserInputSchema>;

export const updateTrainingPlanInputSchema = z.object({
  id: z.number(),
  name: z.string().min(1).optional(),
  description: z.string().nullable().optional()
});

export type UpdateTrainingPlanInput = z.infer<typeof updateTrainingPlanInputSchema>;

export const updateTemplateTrainingInputSchema = z.object({
  id: z.number(),
  name: z.string().min(1).optional(),
  description: z.string().nullable().optional()
});

export type UpdateTemplateTrainingInput = z.infer<typeof updateTemplateTrainingInputSchema>;

export const updateTemplateExerciseInputSchema = z.object({
  id: z.number(),
  description: z.string().nullable().optional(),
  order_index: z.number().int().nonnegative().optional()
});

export type UpdateTemplateExerciseInput = z.infer<typeof updateTemplateExerciseInputSchema>;

export const updateTemplateSetsInputSchema = z.object({
  id: z.number(),
  reps: z.number().int().positive().optional(),
  weight: z.number().nonnegative().optional()
});

export type UpdateTemplateSetsInput = z.infer<typeof updateTemplateSetsInputSchema>;

export const completeTrainingInputSchema = z.object({
  id: z.number(),
  completed_at: z.coerce.date()
});

export type CompleteTrainingInput = z.infer<typeof completeTrainingInputSchema>;

export const updateCompletedSetsInputSchema = z.object({
  id: z.number(),
  reps: z.number().int().nonnegative().optional(),
  weight: z.number().nonnegative().optional()
});

export type UpdateCompletedSetsInput = z.infer<typeof updateCompletedSetsInputSchema>;

// Query schemas

export const getUserByIdInputSchema = z.object({
  id: z.number()
});

export type GetUserByIdInput = z.infer<typeof getUserByIdInputSchema>;

export const getTrainingPlansByUserIdInputSchema = z.object({
  user_id: z.number()
});

export type GetTrainingPlansByUserIdInput = z.infer<typeof getTrainingPlansByUserIdInputSchema>;

export const getTemplateTrainingsByPlanIdInputSchema = z.object({
  training_plan_id: z.number()
});

export type GetTemplateTrainingsByPlanIdInput = z.infer<typeof getTemplateTrainingsByPlanIdInputSchema>;

export const getTemplateExercisesByTrainingIdInputSchema = z.object({
  template_training_id: z.number()
});

export type GetTemplateExercisesByTrainingIdInput = z.infer<typeof getTemplateExercisesByTrainingIdInputSchema>;

export const getTemplateSetsByExerciseIdInputSchema = z.object({
  template_exercise_id: z.number()
});

export type GetTemplateSetsByExerciseIdInput = z.infer<typeof getTemplateSetsByExerciseIdInputSchema>;

export const getCompletedTrainingsByUserIdInputSchema = z.object({
  user_id: z.number()
});

export type GetCompletedTrainingsByUserIdInput = z.infer<typeof getCompletedTrainingsByUserIdInputSchema>;

export const getStudentsByCoachIdInputSchema = z.object({
  coach_id: z.number()
});

export type GetStudentsByCoachIdInput = z.infer<typeof getStudentsByCoachIdInputSchema>;