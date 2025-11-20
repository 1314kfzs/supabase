import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import LoadingSpinner from '../components/UI/LoadingSpinner'
import { useBlogPosts } from '../hooks/useBlogPosts'

const BlogPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('全部')
  const [currentPage, setCurrentPage] = useState(1)
  const [postsPerPage] = useState(4) // 每页显示4篇文章
  const [searchTerm, setSearchTerm] = useState('') // 搜索关键词

  const { data: blogPosts = [], isLoading, isError, error } = useBlogPosts()

  const categories = useMemo(() => {
    const uniqueCategories = Array.from(
      new Set(
        blogPosts
          .map((post) => post.category || '未分类')
          .filter(Boolean)
      )
    )
    return ['全部', ...uniqueCategories]
  }, [blogPosts])

  // 按分类和搜索关键词筛选
  const filteredPosts = blogPosts.filter(post => {
    const category = post.category || '未分类'
    const tags = post.tags ?? []
    const excerpt = post.excerpt || ''

    // 分类筛选
    const categoryMatch = activeCategory === '全部' || category === activeCategory

    // 搜索关键词筛选（不区分大小写）
    const searchMatch = !searchTerm ||
      post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))

    return categoryMatch && searchMatch
  })

  // 计算分页数据
  const totalPages = Math.ceil(filteredPosts.length / postsPerPage)
  const startIndex = (currentPage - 1) * postsPerPage
  const currentPosts = filteredPosts.slice(startIndex, startIndex + postsPerPage)

  // 分页切换函数
  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page)
      // 滚动到页面顶部
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  // 生成页码数组
  const getPageNumbers = () => {
    const pages = []
    const maxVisiblePages = 5

    let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2))
    let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1)

    if (endPage - startPage + 1 < maxVisiblePages) {
      startPage = Math.max(1, endPage - maxVisiblePages + 1)
    }

    for (let i = startPage; i <= endPage; i++) {
      pages.push(i)
    }

    return pages
  }

  // 分类切换时重置页码
  const handleCategoryChange = (category: string) => {
    setActiveCategory(category)
    setCurrentPage(1) // 切换到第一页
  }

  // 搜索处理函数
  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(event.target.value)
    setCurrentPage(1) // 搜索时重置到第一页
  }

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="py-20">
          <LoadingSpinner size="lg" />
          <p className="text-center text-gray-400 mt-4">正在加载博客文章...</p>
        </div>
      )
    }

    if (isError) {
      return (
        <div className="py-20 text-center text-red-400">
          加载博客文章失败：{error?.message || '未知错误'}
        </div>
      )
    }

    if (filteredPosts.length === 0) {
      return (
        <div className="py-16 text-center text-gray-400">
          暂无满足条件的文章，换个关键词试试吧～
        </div>
      )
    }

    return (
      <>
        {/* 博客文章网格 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {currentPosts.map((post) => {
            const category = post.category || '未分类'
            const coverImage = post.cover_image || post.image_url
            const readTime = post.read_time || 5
            const publishedText = post.published_at
              ? new Date(post.published_at).toLocaleDateString()
              : '待发布'

            return (
              <article
                key={post.id}
                className="card hover:shadow-2xl transition-transform duration-300 hover:-translate-y-2"
              >
                <div className="bg-gray-700 h-48 rounded-lg mb-6 overflow-hidden relative cursor-pointer">
                  <Link to={`/blog/${post.slug}`} className="block w-full h-full">
                    {coverImage ? (
                      <img
                        src={coverImage}
                        alt={post.title}
                        className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-gray-600 to-gray-800 flex items-center justify-center">
                        <span className="text-gray-300 text-sm">暂无封面</span>
                      </div>
                    )}
                    <div className="absolute inset-0 bg-black bg-opacity-20 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity duration-300">
                      <span className="text-white font-medium">阅读全文</span>
                    </div>
                  </Link>
                </div>

                <div className="flex justify-between items-center mb-3">
                  <span className="bg-primary-500 text-white px-3 py-1 rounded-full text-xs font-medium">
                    {category}
                  </span>
                  <div className="text-sm text-gray-500">
                    {publishedText} • {readTime}分钟阅读
                  </div>
                </div>

                <h2 className="text-2xl font-bold text-white mb-3 hover:text-primary-500 transition-colors cursor-pointer">
                  {post.title}
                </h2>

                <p className="text-gray-400 mb-4 line-clamp-3">
                  {post.excerpt}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {(post.tags ?? []).map((tag) => (
                    <span key={tag} className="bg-gray-700 text-gray-300 px-2 py-1 rounded text-xs">
                      #{tag}
                    </span>
                  ))}
                </div>

                <Link
                  to={`/blog/${post.slug}`}
                  className="text-primary-500 hover:text-primary-400 font-medium"
                >
                  阅读全文 →
                </Link>
              </article>
            )
          })}
        </div>

        {/* 分页 */}
        <div className="flex justify-center mt-12">
          <div className="flex items-center space-x-2">
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className={`btn-secondary text-sm ${currentPage === 1 ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              上一页
            </button>

            {getPageNumbers().map((page) => (
              <button
                key={page}
                onClick={() => handlePageChange(page)}
                className={`btn ${currentPage === page ? 'btn-primary' : 'btn-secondary'} text-sm`}
              >
                {page}
              </button>
            ))}

            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className={`btn-secondary text-sm ${currentPage === totalPages ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              下一页
            </button>
          </div>
        </div>

        {/* 分页信息 */}
        <div className="text-center mt-4 text-gray-400 text-sm">
          第 {currentPage} 页，共 {totalPages || 1} 页，显示 {currentPosts.length} 篇文章
          {activeCategory !== '全部' && ` (分类: ${activeCategory})`}
          {searchTerm && ` (搜索: "${searchTerm}")`}
        </div>
      </>
    )
  }

  return (
    <div className="py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 页面标题 */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-white mb-4">技术博客</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            分享前端开发、后端架构、DevOps和系统设计等方面的技术见解和实践经验
          </p>
        </div>

        {/* 分类筛选 */}
        <div className="flex flex-wrap justify-center gap-3 mb-8">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => handleCategoryChange(category)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${activeCategory === category
                  ? 'bg-primary-500 text-white shadow-lg transform scale-105'
                  : 'bg-gray-700 text-gray-300 hover:bg-gray-600 hover:transform hover:scale-105'
                }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* 搜索框 */}
        <div className="max-w-md mx-auto mb-12">
          <div className="relative">
            <input
              type="text"
              placeholder="搜索博客文章..."
              value={searchTerm}
              onChange={handleSearchChange}
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-primary-500 transition-colors duration-300"
            />
            <div className="absolute right-3 top-3 text-gray-400">
              🔍
            </div>
            {searchTerm && (
              <button
                onClick={() => {
                  setSearchTerm('')
                  setCurrentPage(1)
                }}
                className="absolute right-10 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-300"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {renderContent()}
      </div>
    </div>
  )
}

export default BlogPage