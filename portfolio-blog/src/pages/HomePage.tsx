import React from 'react'
import { Link } from 'react-router-dom'
import { useProfile } from '../hooks/useProfile'
import { useFeaturedProjects } from '../hooks/useProjects'
import { useLatestBlogPosts } from '../hooks/useBlogPosts'

const HomePage: React.FC = () => {
  const { data: profile } = useProfile()
  const { data: featuredProjects = [] } = useFeaturedProjects()
  const { data: latestBlogPosts = [] } = useLatestBlogPosts()

  const heroStats = [
    {
      label: '项目交付',
      value: `${Math.max(featuredProjects.length || 0, 12)}+`,
      description: '企业级 / 开源案例'
    },
    {
      label: '内容输出',
      value: `${Math.max(latestBlogPosts.length * 10, 60)}+`,
      description: '技术文章与分享'
    },
    {
      label: '技术栈',
      value: `${profile?.skills?.length || 10}+`,
      description: '持续打磨的技能树'
    }
  ]

  const heroHighlights = (profile?.skills ?? ['React', 'TypeScript', 'Node.js', 'Supabase', 'DevOps', 'PostgreSQL'])
    .slice(0, 6)

  const valuePillars = [
    {
      icon: '🧠',
      title: '产品化视角',
      description: '将复杂需求拆解为可度量的里程碑，兼顾用户体验与可运维性。'
    },
    {
      icon: '🧱',
      title: '工程可信度',
      description: '以自动化、监控与代码规范为底座，保证交付质量与可持续演进。'
    },
    {
      icon: '🤝',
      title: '沟通与共创',
      description: '跨职能沟通、知识分享与文档化沉淀，帮助团队保持同频协作。'
    }
  ]

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Hero */}
      <section className="relative overflow-hidden py-24">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-32 right-0 w-96 h-96 rounded-full bg-primary-500 opacity-20 blur-3xl" />
          <div className="absolute bottom-0 left-0 w-[28rem] h-[28rem] rounded-full bg-indigo-900 opacity-30 blur-[140px]" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-primary-300 mb-6">Portfolio &amp; Blog</p>
              <h1 className="text-4xl md:text-6xl font-black leading-tight mb-6">
                欢迎来到{profile?.full_name || '施贻鹏'}的
                <span className="text-primary-400"> 数字工作室</span>
              </h1>
              <p className="text-lg md:text-xl text-gray-300 max-w-2xl mb-10">
                {profile?.bio || '全栈工程师，专注前端体验与云原生后端的统一设计，把工程实践转化为可复用的方法论。'}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <Link to="/projects" className="btn-primary text-lg px-10 py-3">
                  查看作品集
                </Link>
                <Link to="/blog" className="btn-secondary text-lg px-10 py-3">
                  阅读博客洞见
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {heroStats.map((stat) => (
                  <div key={stat.label} className="rounded-3xl border border-white/5 bg-white/5 backdrop-blur px-5 py-6">
                    <div className="text-3xl font-semibold text-white">{stat.value}</div>
                    <p className="mt-1 text-sm text-gray-400">{stat.label}</p>
                    <p className="mt-2 text-xs text-gray-500">{stat.description}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-[32px] p-8 backdrop-blur">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <p className="text-sm text-gray-400">当前身份</p>
                  <p className="text-xl font-semibold">{profile?.title || '全栈工程师 / 技术作者'}</p>
                </div>
                <span className="px-4 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-sm">Available</span>
              </div>
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="rounded-2xl bg-gray-900/60 px-4 py-3 border border-white/5">
                  <p className="text-xs text-gray-400">坐标</p>
                  <p className="text-sm font-medium">{profile?.location || '上海 · 远程优先'}</p>
                </div>
                <div className="rounded-2xl bg-gray-900/60 px-4 py-3 border border-white/5">
                  <p className="text-xs text-gray-400">聚焦领域</p>
                  <p className="text-sm font-medium">Web · 云原生 · AI 工具</p>
                </div>
              </div>
              <p className="text-sm text-gray-300 leading-relaxed border-l-2 border-primary-500 pl-4">
                与其堆砌技术，不如让技术讲故事。用系统化思维把每次迭代变成可复用的经验。
              </p>
              <div className="mt-8 grid grid-cols-2 gap-3">
                {heroHighlights.map((highlight) => (
                  <div
                    key={highlight}
                    className="rounded-2xl border border-white/10 bg-gray-900/40 px-4 py-3 text-sm text-gray-200"
                  >
                    {highlight}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Value Pillars */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-primary-300 mb-3">核心理念</p>
              <h2 className="text-3xl md:text-4xl font-bold">把工程实践沉淀成可复制的价值</h2>
            </div>
            <p className="text-gray-400 max-w-2xl">
              从需求研发生命周期到上线运维，构建一条透明可控的交付链路，确保体验、速度与质量并行不悖。
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {valuePillars.map((pillar) => (
              <div key={pillar.title} className="rounded-3xl border border-white/5 bg-gradient-to-br from-gray-900 to-gray-900/40 p-8">
                <div className="text-3xl mb-4">{pillar.icon}</div>
                <h3 className="text-xl font-semibold mb-3">{pillar.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed">{pillar.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills */}
      {profile?.skills && profile.skills.length > 0 && (
        <section className="py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-gradient-to-br from-gray-900 via-gray-900/70 to-gray-800 border border-white/5 rounded-[32px] p-10">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8 mb-10">
                <div>
                  <p className="text-sm uppercase tracking-[0.3em] text-primary-300 mb-3">技能坐标系</p>
                  <h2 className="text-3xl font-bold mb-3">技术图谱与持续学习</h2>
                  <p className="text-gray-400">
                    涵盖前端体验、后端服务、云基础设施与 AIGC 工具链，通过系统化建设保障交付质量。
                  </p>
                </div>
                <span className="px-5 py-2 rounded-full border border-white/10 text-sm text-gray-300">
                  {profile.skills.length} 项核心技能
                </span>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                {profile.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-2xl bg-gray-800/60 border border-white/5 px-4 py-2 text-sm text-gray-100 text-center"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Featured Projects */}
      <section className="py-20 bg-gray-900/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-primary-300 mb-3">Projects</p>
              <h2 className="text-3xl font-bold">精选项目 · 经验沉淀</h2>
            </div>
            <p className="text-gray-400 max-w-2xl">
              从企业级后台、可视化中台到 AI 助手工具，每一个案例都覆盖产品设计、架构决策与上线运维。
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {featuredProjects.map((project) => {
              const coverImage = project.cover_image || project.image_url
              return (
                <div
                  key={project.id}
                  className="card h-full flex flex-col transition-transform duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary-500/15"
                >
                  {coverImage && (
                    <img
                      src={coverImage}
                      alt={project.title}
                      className="w-full h-48 object-cover rounded-2xl mb-5"
                    />
                  )}
                  <div className="flex-grow flex flex-col">
                    <p className="text-xs uppercase tracking-[0.4em] text-primary-300 mb-2">{project.category || 'Project'}</p>
                    <h3 className="text-xl font-semibold text-white mb-3">{project.title}</h3>
                    <p className="text-gray-400 mb-4 line-clamp-3 flex-grow">{project.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies?.map((tech) => (
                        <span key={tech} className="bg-gray-800 text-gray-200 px-3 py-1 rounded-full text-xs">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
          <div className="text-center mt-14">
            <Link to="/projects" className="btn-primary px-10 py-3">查看更多项目</Link>
          </div>
        </div>
      </section>

      {/* Latest Blog */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-primary-300 mb-3">Blog</p>
              <h2 className="text-3xl font-bold">最新洞察 · 真实复盘</h2>
            </div>
            <p className="text-gray-400 max-w-2xl">
              记录工程实践、架构思考与团队协作心得，分享可落地的经验与工具链。
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {latestBlogPosts.map((post) => {
              const coverImage = post.cover_image || post.image_url
              return (
                <Link
                  key={post.id}
                  to={`/blog/${post.slug}`}
                  className="card hover:-translate-y-2 transition-transform duration-300 bg-gray-900/40 border border-white/5 hover:shadow-2xl hover:shadow-primary-500/10"
                >
                  {coverImage && (
                    <img
                      src={coverImage}
                      alt={post.title}
                      className="w-full h-48 object-cover rounded-2xl mb-5"
                    />
                  )}
                  <p className="text-xs uppercase tracking-[0.4em] text-primary-300 mb-2">{post.category || 'Blog'}</p>
                  <h3 className="text-xl font-semibold text-white mb-3">{post.title}</h3>
                  <p className="text-gray-400 mb-5 line-clamp-3">{post.excerpt}</p>
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <span>{post.view_count || 0} 次阅读</span>
                    <span>{post.published_at ? new Date(post.published_at).toLocaleDateString() : '待发布'}</span>
                  </div>
                </Link>
              )
            })}
          </div>
          <div className="text-center mt-14">
            <Link to="/blog" className="btn-secondary px-10 py-3">探索全部文章</Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="rounded-[32px] border border-white/10 bg-gradient-to-br from-primary-500/20 via-gray-900 to-gray-900/80 px-10 py-14">
            <p className="text-sm uppercase tracking-[0.3em] text-primary-200 mb-4">Let&apos;s Build</p>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">准备好一起打造下一段作品了吗？</h2>
            <p className="text-gray-300 mb-10">
              如果你正在寻找一位既懂产品又懂工程的伙伴，欢迎和我聊聊。无论是复杂后台系统、可视化体验还是 AI 工具探索，我都乐于协作。
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/projects" className="btn-primary px-10 py-3">
                查看过往经验
              </Link>
              <Link to="/blog" className="btn-secondary px-10 py-3">
                阅读实践洞见
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default HomePage