import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import { MDXRemote } from 'next-mdx-remote'
import { serialize } from 'next-mdx-remote/serialize'

export default function BlogPost({ source, frontMatter } : any){
  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold">{frontMatter.title}</h1>
      <p className="text-sm text-zinc-500">{frontMatter.date}</p>
      <div className="mt-6 prose max-w-none">
        <MDXRemote {...source} />
      </div>
    </div>
  )
}

export async function getStaticPaths(){
  const files = fs.readdirSync(path.join(process.cwd(), 'content','blog'))
  const paths = files.map(fn => ({ params: { slug: fn.replace(/\.mdx?$/, '') } }))
  return { paths, fallback: false }
}

export async function getStaticProps({ params }: any){
  const fullPath = path.join(process.cwd(), 'content','blog', params.slug + '.md')
  const source = fs.readFileSync(fullPath, 'utf8')
  const { content, data } = matter(source)
  const mdxSource = await serialize(content)
  return { props: { source: mdxSource, frontMatter: data } }
}
