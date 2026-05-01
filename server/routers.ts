import { z } from "zod";
import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { getAllPosts, getPostBySlug, getPostsByCategory, getAllCategories, getCategoryBySlug, getAffiliateBlocksByPostId } from "./db";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  // Blog routes
  posts: router({
    list: publicProcedure.query(async () => {
      return getAllPosts();
    }),
    bySlug: publicProcedure.input(z.object({ slug: z.string() })).query(async ({ input }) => {
      return getPostBySlug(input.slug);
    }),
    byCategory: publicProcedure.input(z.object({ categoryId: z.number() })).query(async ({ input }) => {
      return getPostsByCategory(input.categoryId);
    }),
  }),

  categories: router({
    list: publicProcedure.query(async () => {
      return getAllCategories();
    }),
    bySlug: publicProcedure.input(z.object({ slug: z.string() })).query(async ({ input }) => {
      return getCategoryBySlug(input.slug);
    }),
  }),

  affiliateBlocks: router({
    byPostId: publicProcedure.input(z.object({ postId: z.number() })).query(async ({ input }) => {
      return getAffiliateBlocksByPostId(input.postId);
    }),
  }),
});

export type AppRouter = typeof appRouter;
