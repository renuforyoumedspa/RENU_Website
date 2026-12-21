import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import BlogArticle, { blogArticleMetadata } from '@/components/BlogArticle';
import { getAllBlogPosts, getBlogPostBySlug, isRootBlogSlug } from '@/sanity/lib/queries';

export async function generateStaticParams() {
  const posts = await getAllBlogPosts();
  return posts.filter((post) => !isRootBlogSlug(post.slug)).map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps<'/blog/[slug]'>): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) return {};
  return blogArticleMetadata(post, `/blog/${post.slug}/`);
}

export default async function BlogPostPage({ params }: PageProps<'/blog/[slug]'>) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) notFound();
  return <BlogArticle post={post} pagePath={`/blog/${post.slug}/`} />;
}
