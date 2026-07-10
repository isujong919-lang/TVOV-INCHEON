import React, { useState } from 'react';
import { Search, Calendar, Eye, User, FileText, Image, ArrowLeft, BookOpen, X, Edit, Trash2 } from 'lucide-react';
import { Post } from '../types';

interface ContentTabProps {
  posts: Post[];
  selectedPost: Post | null;
  setSelectedPost: (post: Post | null) => void;
  incrementViews: (postId: string) => void;
  isAdmin: boolean;
  updatePost: (post: Post) => void;
  deletePost: (id: string) => void;
}

export default function ContentTab({
  posts,
  selectedPost,
  setSelectedPost,
  incrementViews,
  isAdmin,
  updatePost,
  deletePost
}: ContentTabProps) {
  const [activeCategory, setActiveCategory] = useState<'all' | 'announcement' | 'review' | 'gallery'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Edit states
  const [editingPostId, setEditingPostId] = useState<string | null>(null);
  const [editPostForm, setEditPostForm] = useState<{
    title: string;
    content: string;
    category: 'announcement' | 'review' | 'gallery';
    imageUrl?: string;
  } | null>(null);

  const startEditingPost = (post: Post) => {
    setEditingPostId(post.id);
    setEditPostForm({
      title: post.title,
      content: post.content,
      category: post.category,
      imageUrl: post.imageUrl || ''
    });
  };

  // Filtering logic
  const filteredPosts = posts.filter((post) => {
    const matchesCategory = activeCategory === 'all' || post.category === activeCategory;
    const matchesSearch = 
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      post.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.author.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handlePostClick = (post: Post) => {
    incrementViews(post.id);
    setSelectedPost(post);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 font-sans">
      
      {/* Detail Overlay View (If an item is selected) */}
      {selectedPost ? (
        editingPostId === selectedPost.id ? (
          <div className="bg-[#0a0a0a] rounded-2xl border border-incheon-blue p-6 sm:p-10 space-y-6 max-w-4xl mx-auto font-sans">
            <div className="flex items-center gap-2 border-b border-white/10 pb-4">
              <Edit className="w-5 h-5 text-incheon-blue" />
              <h2 className="text-xl font-bold text-white">게시글 직접 수정</h2>
            </div>
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-white/50 uppercase tracking-widest">게시판 분류</label>
                  <select
                    value={editPostForm?.category}
                    onChange={(e) => setEditPostForm(prev => prev ? { ...prev, category: e.target.value as any } : null)}
                    className="w-full bg-black border border-white/10 rounded-xl px-4 py-2 text-xs sm:text-sm text-white focus:outline-none focus:border-incheon-blue"
                  >
                    <option value="announcement">공지사항</option>
                    <option value="review">응원후기</option>
                    <option value="gallery">사진첩 (사진첩)</option>
                  </select>
                </div>
                {editPostForm?.category === 'gallery' && (
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black text-white/50 uppercase tracking-widest">이미지 URL</label>
                    <input
                      type="text"
                      value={editPostForm?.imageUrl}
                      onChange={(e) => setEditPostForm(prev => prev ? { ...prev, imageUrl: e.target.value } : null)}
                      className="w-full bg-black border border-white/10 rounded-xl px-4 py-2 text-xs sm:text-sm text-white focus:outline-none focus:border-incheon-blue font-mono"
                    />
                  </div>
                )}
              </div>
              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-white/50 uppercase tracking-widest">제목</label>
                <input
                  type="text"
                  value={editPostForm?.title}
                  onChange={(e) => setEditPostForm(prev => prev ? { ...prev, title: e.target.value } : null)}
                  className="w-full bg-black border border-white/10 rounded-xl px-4 py-2 text-xs sm:text-sm text-white focus:outline-none focus:border-incheon-blue font-bold"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-white/50 uppercase tracking-widest">내용</label>
                <textarea
                  rows={10}
                  value={editPostForm?.content}
                  onChange={(e) => setEditPostForm(prev => prev ? { ...prev, content: e.target.value } : null)}
                  className="w-full bg-black border border-white/10 rounded-xl px-4 py-2 text-xs sm:text-sm text-white focus:outline-none focus:border-incheon-blue font-sans leading-relaxed"
                />
              </div>
            </div>
            <div className="flex justify-end gap-2.5 pt-4 border-t border-white/5">
              <button
                type="button"
                onClick={() => setEditingPostId(null)}
                className="px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-xs font-bold text-white/75 cursor-pointer"
              >
                취소
              </button>
              <button
                type="button"
                onClick={() => {
                  if (editPostForm) {
                    const updated: Post = {
                      ...selectedPost,
                      title: editPostForm.title,
                      content: editPostForm.content,
                      category: editPostForm.category,
                      imageUrl: editPostForm.category === 'gallery' ? editPostForm.imageUrl : undefined
                    };
                    updatePost(updated);
                    setSelectedPost(updated);
                    setEditingPostId(null);
                  }
                }}
                className="px-4 py-2 bg-incheon-blue hover:bg-incheon-blue/80 text-white rounded-xl text-xs font-bold cursor-pointer"
              >
                저장하기
              </button>
            </div>
          </div>
        ) : (
          <div className="bg-[#0a0a0a] rounded-2xl border border-white/5 overflow-hidden shadow-2xl max-w-4xl mx-auto">
            
            {/* Post Header Image (For gallery or rich post) */}
            {selectedPost.imageUrl && (
              <div className="relative h-[280px] sm:h-[350px] w-full">
                <img 
                  src={selectedPost.imageUrl} 
                  alt={selectedPost.title} 
                  className="w-full h-full object-cover"
                  onError={(e) => { e.currentTarget.style.display = 'none'; }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] to-transparent" />
              </div>
            )}

            <div className="p-6 sm:p-10 space-y-6">
              
              {/* Navigation back and Category tag */}
              <div className="flex justify-between items-center">
                <button
                  onClick={() => setSelectedPost(null)}
                  className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-white/50 hover:text-white transition-colors group cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
                  목록으로 돌아가기
                </button>
                
                <span className={`text-[10px] px-2.5 py-1 rounded-full font-bold uppercase ${
                  selectedPost.category === 'announcement'
                    ? 'bg-red-500/15 text-red-400 border border-red-500/20'
                    : selectedPost.category === 'review'
                    ? 'bg-incheon-blue/20 text-incheon-blue border border-incheon-blue/30'
                    : 'bg-incheon-yellow/15 text-incheon-yellow border border-incheon-yellow/20'
                }`}>
                  {selectedPost.category === 'announcement' ? '공지사항' : selectedPost.category === 'review' ? '응원후기' : '사진첩'}
                </span>
              </div>

              {/* Title Area */}
              <div className="space-y-4">
                <h1 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-white leading-tight tracking-tight">
                  {selectedPost.title}
                </h1>
                
                <div className="flex flex-wrap items-center gap-3 text-xs text-white/40 border-b border-white/10 pb-5">
                  <div className="flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5 text-white/35" />
                    <span className="font-semibold text-white/70">{selectedPost.author}</span>
                  </div>
                  <span>•</span>
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-white/35" />
                    <span>{selectedPost.createdAt}</span>
                  </div>
                  <span>•</span>
                  <div className="flex items-center gap-1.5">
                    <Eye className="w-3.5 h-3.5 text-white/35" />
                    <span>조회 {selectedPost.views}회</span>
                  </div>
                </div>
              </div>

              {/* Markdown-style plain content */}
              <div className="text-white/80 text-xs sm:text-sm leading-relaxed space-y-4 whitespace-pre-wrap font-medium">
                {selectedPost.content}
              </div>

              {/* Bottom Actions */}
              <div className="pt-6 border-t border-white/10 flex justify-between items-center">
                {isAdmin ? (
                  <div className="flex gap-2">
                    <button
                      onClick={() => startEditingPost(selectedPost)}
                      className="px-4 py-2 bg-white/5 hover:bg-white/10 text-white/80 hover:text-white text-xs sm:text-sm font-bold rounded-xl transition-all border border-white/10 flex items-center gap-1.5 cursor-pointer"
                    >
                      <Edit className="w-3.5 h-3.5" />
                      수정
                    </button>
                    <button
                      onClick={() => {
                        if (confirm('이 게시글을 정말로 삭제하시겠습니까?')) {
                          deletePost(selectedPost.id);
                          setSelectedPost(null);
                        }
                      }}
                      className="px-4 py-2 bg-[#120505] hover:bg-red-950/40 text-red-400 hover:text-red-300 text-xs sm:text-sm font-bold rounded-xl transition-all border border-red-950/20 flex items-center gap-1.5 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      삭제
                    </button>
                  </div>
                ) : (
                  <div />
                )}

                <button
                  onClick={() => setSelectedPost(null)}
                  className="px-5 py-2 bg-white/5 hover:bg-white/10 text-white text-xs sm:text-sm font-bold rounded-xl transition-all border border-white/10 cursor-pointer"
                >
                  닫기
                </button>
              </div>

            </div>
          </div>
        )
      ) : (
        /* List View */
        <div className="space-y-8">
          
          {/* Header Description */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <h2 className="text-2xl sm:text-3xl font-black text-white flex items-center gap-2">
                <BookOpen className="w-7 h-7 text-incheon-blue" />
                보드 & 갤러리
              </h2>
              <p className="text-sm text-white/60">TVOV 소식 공유 및 경기 관전 후기와 현장 스케치를 전합니다.</p>
            </div>

            {/* Search Input */}
            <div className="relative w-full md:max-w-xs">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                <Search className="w-4 h-4 text-white/40" />
              </span>
              <input
                type="text"
                placeholder="제목, 본문, 작성자 검색..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#0a0a0a] border border-white/5 focus:border-incheon-blue focus:ring-1 focus:ring-incheon-blue rounded-xl pl-10 pr-4 py-2 text-xs sm:text-sm text-white placeholder-white/35 focus:outline-none transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-white/40 hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap gap-2 border-b border-white/10 pb-4">
            {[
              { id: 'all', name: '전체보기' },
              { id: 'announcement', name: '공지사항' },
              { id: 'review', name: '응원후기' },
              { id: 'gallery', name: '사진첩' },
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id as any)}
                className={`px-4 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer border ${
                  activeCategory === cat.id
                    ? 'bg-incheon-blue text-white border-incheon-blue shadow-md shadow-incheon-blue/10'
                    : 'bg-white/5 hover:bg-white/10 text-white/60 hover:text-white border-white/5'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* Grid Layouts */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPosts.map((post) => {
              const isGallery = post.category === 'gallery';
              return (
                <div
                  key={post.id}
                  onClick={() => handlePostClick(post)}
                  className="bg-[#0a0a0a] rounded-2xl border border-white/5 hover:border-incheon-blue/20 transition-all cursor-pointer flex flex-col overflow-hidden group hover:-translate-y-1 hover:shadow-lg hover:shadow-incheon-blue/5"
                >
                  
                  {/* Thumbnail for Photo/Gallery posts */}
                  {isGallery && post.imageUrl ? (
                    <div className="relative aspect-video w-full overflow-hidden">
                      <img 
                        src={post.imageUrl} 
                        alt={post.title} 
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        onError={(e) => { e.currentTarget.style.display = 'none'; }}
                      />
                      <div className="absolute inset-0 bg-black/10" />
                      <div className="absolute top-3 left-3 bg-incheon-yellow text-black font-extrabold text-[9px] px-2 py-0.5 rounded-full uppercase tracking-wider">
                        PHOTO
                      </div>
                    </div>
                  ) : post.category === 'announcement' ? (
                    <div className="p-3.5 bg-red-500/5 border-b border-red-500/10 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse" />
                      <span className="text-[9px] font-black text-red-500 tracking-wider">IMPORTANT NOTICE</span>
                    </div>
                  ) : (
                    <div className="p-3.5 bg-incheon-blue/5 border-b border-incheon-blue/10 flex items-center gap-2">
                      <FileText className="w-3 h-3 text-incheon-blue" />
                      <span className="text-[9px] font-black text-incheon-blue tracking-wider">MATCH REVIEW</span>
                    </div>
                  )}

                  {/* Body Info */}
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <h3 className="font-extrabold text-white text-sm sm:text-base leading-snug group-hover:text-incheon-blue transition-colors line-clamp-2">
                        {post.title}
                      </h3>
                      <p className="text-xs text-white/55 line-clamp-3 leading-relaxed font-medium">
                        {post.content}
                      </p>
                    </div>

                     <div className="pt-3 border-t border-white/5 flex items-center justify-between text-[10px] text-white/40">
                      <div className="flex items-center gap-1.5">
                        <User className="w-3 h-3 text-white/30" />
                        <span className="font-medium text-white/60 truncate max-w-[100px]">{post.author}</span>
                      </div>
                      <div className="flex items-center gap-2.5">
                        {isAdmin ? (
                          <div className="flex items-center gap-1.5" onClick={(e) => e.stopPropagation()}>
                            <button
                              type="button"
                              onClick={() => {
                                incrementViews(post.id);
                                setSelectedPost(post);
                                startEditingPost(post);
                              }}
                              className="p-1 bg-white/5 hover:bg-white/10 rounded border border-white/5 text-white/60 hover:text-white transition-colors cursor-pointer"
                              title="수정"
                            >
                              <Edit className="w-3 h-3" />
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                if (confirm('이 게시글을 정말 삭제하시겠습니까?')) {
                                  deletePost(post.id);
                                }
                              }}
                              className="p-1 bg-[#120505] hover:bg-red-950/40 rounded border border-red-950/20 hover:border-red-900/40 text-red-400 hover:text-red-300 transition-colors cursor-pointer"
                              title="삭제"
                            >
                              <Trash2 className="w-3 h-3" />
                            </button>
                          </div>
                        ) : (
                          <>
                            <span>{post.createdAt}</span>
                            <div className="flex items-center gap-0.5">
                              <Eye className="w-3 h-3 text-white/30" />
                              <span>{post.views}</span>
                            </div>
                          </>
                        )}
                      </div>
                    </div>
                  </div>

                </div>
              );
            })}
          </div>

          {/* Empty State */}
          {filteredPosts.length === 0 && (
            <div className="bg-[#0a0a0a] border border-white/5 rounded-2xl py-16 text-center max-w-lg mx-auto space-y-3">
              <div className="w-10 h-10 bg-white/5 border border-white/10 text-white/30 flex items-center justify-center rounded-xl mx-auto">
                <Search className="w-5 h-5" />
              </div>
              <h4 className="text-white font-bold text-sm">검색 결과가 없습니다</h4>
              <p className="text-xs text-white/40">다른 키워드나 태그를 선택하여 게시물을 다시 탐색해 보세요.</p>
            </div>
          )}

        </div>
      )}

    </div>
  );
}
