import { serial, text, pgTable, timestamp, integer, numeric } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';

// Users table
export const usersTable = pgTable('users', {
  id: serial('id').primaryKey(),
  first_name: text('first_name').notNull(),
  created_at: timestamp('created_at').defaultNow().notNull(),
});

// Roles table
export const rolesTable = pgTable('roles', {
  id: serial('id').primaryKey(),
  name: text('name').notNull().unique(),
});

// User roles junction table (many-to-many)
export const userRolesTable = pgTable('user_roles', {
  id: serial('id').primaryKey(),
  user_id: integer('user_id').notNull().references(() => usersTable.id, { onDelete: 'cascade' }),
  role_id: integer('role_id').notNull().references(() => rolesTable.id, { onDelete: 'cascade' }),
});

// Coach-student relationships table (many-to-many)
export const coachStudentRelationshipsTable = pgTable('coach_student_relationships', {
  id: serial('id').primaryKey(),
  coach_id: integer('coach_id').notNull().references(() => usersTable.id, { onDelete: 'cascade' }),
  student_id: integer('student_id').notNull().references(() => usersTable.id, { onDelete: 'cascade' }),
  created_at: timestamp('created_at').defaultNow().notNull(),
});

// Exercise types table
export const exerciseTypesTable = pgTable('exercise_types', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  muscle_group: text('muscle_group'),
  description: text('description'),
});

// Training plans table
export const trainingPlansTable = pgTable('training_plans', {
  id: serial('id').primaryKey(),
  user_id: integer('user_id').notNull().references(() => usersTable.id, { onDelete: 'cascade' }),
  name: text('name').notNull(),
  description: text('description'),
  created_at: timestamp('created_at').defaultNow().notNull(),
});

// Template trainings table
export const templateTrainingsTable = pgTable('template_trainings', {
  id: serial('id').primaryKey(),
  training_plan_id: integer('training_plan_id').notNull().references(() => trainingPlansTable.id, { onDelete: 'cascade' }),
  name: text('name').notNull(),
  description: text('description'),
  created_at: timestamp('created_at').defaultNow().notNull(),
});

// Template exercises table
export const templateExercisesTable = pgTable('template_exercises', {
  id: serial('id').primaryKey(),
  template_training_id: integer('template_training_id').notNull().references(() => templateTrainingsTable.id, { onDelete: 'cascade' }),
  exercise_type_id: integer('exercise_type_id').notNull().references(() => exerciseTypesTable.id, { onDelete: 'cascade' }),
  description: text('description'),
  order_index: integer('order_index').notNull().default(0),
});

// Template sets table
export const templateSetsTable = pgTable('template_sets', {
  id: serial('id').primaryKey(),
  template_exercise_id: integer('template_exercise_id').notNull().references(() => templateExercisesTable.id, { onDelete: 'cascade' }),
  set_number: integer('set_number').notNull(),
  reps: integer('reps').notNull(),
  weight: numeric('weight', { precision: 6, scale: 2 }).notNull(),
});

// Completed trainings table
export const completedTrainingsTable = pgTable('completed_trainings', {
  id: serial('id').primaryKey(),
  user_id: integer('user_id').notNull().references(() => usersTable.id, { onDelete: 'cascade' }),
  template_training_id: integer('template_training_id').notNull().references(() => templateTrainingsTable.id, { onDelete: 'cascade' }),
  started_at: timestamp('started_at').notNull(),
  completed_at: timestamp('completed_at'),
});

// Completed exercises table
export const completedExercisesTable = pgTable('completed_exercises', {
  id: serial('id').primaryKey(),
  completed_training_id: integer('completed_training_id').notNull().references(() => completedTrainingsTable.id, { onDelete: 'cascade' }),
  template_exercise_id: integer('template_exercise_id').notNull().references(() => templateExercisesTable.id, { onDelete: 'cascade' }),
});

// Completed sets table
export const completedSetsTable = pgTable('completed_sets', {
  id: serial('id').primaryKey(),
  completed_exercise_id: integer('completed_exercise_id').notNull().references(() => completedExercisesTable.id, { onDelete: 'cascade' }),
  set_number: integer('set_number').notNull(),
  reps: integer('reps').notNull(),
  weight: numeric('weight', { precision: 6, scale: 2 }).notNull(),
});

// Relations
export const usersRelations = relations(usersTable, ({ many }) => ({
  userRoles: many(userRolesTable),
  trainingPlans: many(trainingPlansTable),
  completedTrainings: many(completedTrainingsTable),
  coachRelationships: many(coachStudentRelationshipsTable, { relationName: 'coach' }),
  studentRelationships: many(coachStudentRelationshipsTable, { relationName: 'student' }),
}));

export const rolesRelations = relations(rolesTable, ({ many }) => ({
  userRoles: many(userRolesTable),
}));

export const userRolesRelations = relations(userRolesTable, ({ one }) => ({
  user: one(usersTable, {
    fields: [userRolesTable.user_id],
    references: [usersTable.id],
  }),
  role: one(rolesTable, {
    fields: [userRolesTable.role_id],
    references: [rolesTable.id],
  }),
}));

export const coachStudentRelationshipsRelations = relations(coachStudentRelationshipsTable, ({ one }) => ({
  coach: one(usersTable, {
    fields: [coachStudentRelationshipsTable.coach_id],
    references: [usersTable.id],
    relationName: 'coach',
  }),
  student: one(usersTable, {
    fields: [coachStudentRelationshipsTable.student_id],
    references: [usersTable.id],
    relationName: 'student',
  }),
}));

export const exerciseTypesRelations = relations(exerciseTypesTable, ({ many }) => ({
  templateExercises: many(templateExercisesTable),
}));

export const trainingPlansRelations = relations(trainingPlansTable, ({ one, many }) => ({
  user: one(usersTable, {
    fields: [trainingPlansTable.user_id],
    references: [usersTable.id],
  }),
  templateTrainings: many(templateTrainingsTable),
}));

export const templateTrainingsRelations = relations(templateTrainingsTable, ({ one, many }) => ({
  trainingPlan: one(trainingPlansTable, {
    fields: [templateTrainingsTable.training_plan_id],
    references: [trainingPlansTable.id],
  }),
  templateExercises: many(templateExercisesTable),
  completedTrainings: many(completedTrainingsTable),
}));

export const templateExercisesRelations = relations(templateExercisesTable, ({ one, many }) => ({
  templateTraining: one(templateTrainingsTable, {
    fields: [templateExercisesTable.template_training_id],
    references: [templateTrainingsTable.id],
  }),
  exerciseType: one(exerciseTypesTable, {
    fields: [templateExercisesTable.exercise_type_id],
    references: [exerciseTypesTable.id],
  }),
  templateSets: many(templateSetsTable),
  completedExercises: many(completedExercisesTable),
}));

export const templateSetsRelations = relations(templateSetsTable, ({ one }) => ({
  templateExercise: one(templateExercisesTable, {
    fields: [templateSetsTable.template_exercise_id],
    references: [templateExercisesTable.id],
  }),
}));

export const completedTrainingsRelations = relations(completedTrainingsTable, ({ one, many }) => ({
  user: one(usersTable, {
    fields: [completedTrainingsTable.user_id],
    references: [usersTable.id],
  }),
  templateTraining: one(templateTrainingsTable, {
    fields: [completedTrainingsTable.template_training_id],
    references: [templateTrainingsTable.id],
  }),
  completedExercises: many(completedExercisesTable),
}));

export const completedExercisesRelations = relations(completedExercisesTable, ({ one, many }) => ({
  completedTraining: one(completedTrainingsTable, {
    fields: [completedExercisesTable.completed_training_id],
    references: [completedTrainingsTable.id],
  }),
  templateExercise: one(templateExercisesTable, {
    fields: [completedExercisesTable.template_exercise_id],
    references: [templateExercisesTable.id],
  }),
  completedSets: many(completedSetsTable),
}));

export const completedSetsRelations = relations(completedSetsTable, ({ one }) => ({
  completedExercise: one(completedExercisesTable, {
    fields: [completedSetsTable.completed_exercise_id],
    references: [completedExercisesTable.id],
  }),
}));

// TypeScript types for the table schemas
export type User = typeof usersTable.$inferSelect;
export type NewUser = typeof usersTable.$inferInsert;

export type Role = typeof rolesTable.$inferSelect;
export type NewRole = typeof rolesTable.$inferInsert;

export type UserRole = typeof userRolesTable.$inferSelect;
export type NewUserRole = typeof userRolesTable.$inferInsert;

export type CoachStudentRelationship = typeof coachStudentRelationshipsTable.$inferSelect;
export type NewCoachStudentRelationship = typeof coachStudentRelationshipsTable.$inferInsert;

export type ExerciseType = typeof exerciseTypesTable.$inferSelect;
export type NewExerciseType = typeof exerciseTypesTable.$inferInsert;

export type TrainingPlan = typeof trainingPlansTable.$inferSelect;
export type NewTrainingPlan = typeof trainingPlansTable.$inferInsert;

export type TemplateTraining = typeof templateTrainingsTable.$inferSelect;
export type NewTemplateTraining = typeof templateTrainingsTable.$inferInsert;

export type TemplateExercise = typeof templateExercisesTable.$inferSelect;
export type NewTemplateExercise = typeof templateExercisesTable.$inferInsert;

export type TemplateSets = typeof templateSetsTable.$inferSelect;
export type NewTemplateSets = typeof templateSetsTable.$inferInsert;

export type CompletedTraining = typeof completedTrainingsTable.$inferSelect;
export type NewCompletedTraining = typeof completedTrainingsTable.$inferInsert;

export type CompletedExercise = typeof completedExercisesTable.$inferSelect;
export type NewCompletedExercise = typeof completedExercisesTable.$inferInsert;

export type CompletedSets = typeof completedSetsTable.$inferSelect;
export type NewCompletedSets = typeof completedSetsTable.$inferInsert;

// Export all tables for relation queries
export const tables = {
  users: usersTable,
  roles: rolesTable,
  userRoles: userRolesTable,
  coachStudentRelationships: coachStudentRelationshipsTable,
  exerciseTypes: exerciseTypesTable,
  trainingPlans: trainingPlansTable,
  templateTrainings: templateTrainingsTable,
  templateExercises: templateExercisesTable,
  templateSets: templateSetsTable,
  completedTrainings: completedTrainingsTable,
  completedExercises: completedExercisesTable,
  completedSets: completedSetsTable,
};