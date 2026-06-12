import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useUser } from '../context/UserContext';
import { 
  Users, MessageSquare, ThumbsUp, ShieldAlert, Heart, PlusCircle, Reply
} from 'lucide-react';

const CommunityForum = () => {
  const { t } = useLanguage();
  const { publicForumPosts, addPublicForumPost, forumPosts, addPrivateForumPost } = useUser();
  const [activeTab, setActiveTab] = useState('public'); // 'public' or 'anonymous'
  
  // Create an anonymous cryptographic alias
  const [anonAlias, setAnonAlias] = useState('');
  useEffect(() => {
    const prefixes = ["Anon_Lotus", "Anon_Bloom", "Anon_Fern", "Anon_Amber", "Anon_Ivy"];
    const randPrefix = prefixes[Math.floor(Math.random() * prefixes.length)];
    const randHex = Math.random().toString(16).slice(2, 6);
    setAnonAlias(`${randPrefix}_${randHex}`);
  }, [activeTab]);

  // Form inputs
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState('General');
  const [success, setSuccess] = useState('');

  // Handle new post submit
  const handlePostSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;

    const newPost = {
      id: Date.now(),
      title: title.trim(),
      content: content.trim(),
      category: category,
      likes: 0,
      replies: []
    };

    if (activeTab === 'anonymous') {
      newPost.anonymous = true;
      newPost.userAlias = anonAlias;
      addPrivateForumPost(newPost);
      setSuccess("Topic posted securely & anonymously under your vault.");
    } else {
      newPost.anonymous = false;
      newPost.userAlias = "Sophia_Care"; // Mock user handle
      addPublicForumPost(newPost);
      setSuccess("Topic successfully posted to public board.");
    }

    // Reset fields
    setTitle('');
    setContent('');
    setTimeout(() => setSuccess(''), 3000);
  };

  // Merge context data for rendering
  const displayedPosts = activeTab === 'public' 
    ? publicForumPosts 
    : forumPosts;

  return (
    <div className="fade-in" style={{ paddingBottom: '40px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
        <Users size={28} style={{ color: 'var(--primary-light)' }} />
        <div>
          <h1>{t('forumTitle')}</h1>
          <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>{t('forumSub')}</p>
        </div>
      </div>

      {success && (
        <div className="alert-banner alert-success fade-in">
          <Heart size={18} style={{ color: 'var(--secondary)' }} />
          <span>{success}</span>
        </div>
      )}

      {/* Forum Tab Navigation */}
      <div style={{ display: 'flex', gap: '12px', borderBottom: '1px solid var(--card-border)', paddingBottom: '12px', marginBottom: '24px' }}>
        <button 
          className={`btn ${activeTab === 'public' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => setActiveTab('public')}
          id="forumTabPublic"
        >
          {t('publicBoard')}
        </button>
        <button 
          className={`btn ${activeTab === 'anonymous' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => setActiveTab('anonymous')}
          id="forumTabAnonymous"
        >
          <ShieldAlert size={14} />
          <span>{t('anonymousPortal')}</span>
        </button>
      </div>

      <div className="dashboard-grid">
        
        {/* Left Column: Feed threads list */}
        <div>
          <h2 style={{ marginBottom: '16px' }}>
            {activeTab === 'public' ? "Peer Conversations" : "Confidential Support Portal"}
          </h2>
          
          {activeTab === 'anonymous' && (
            <div className="alert-banner alert-warning" style={{ background: 'rgba(249, 115, 22, 0.08)', color: 'var(--accent-orange)', marginBottom: '16px' }}>
              <ShieldAlert size={16} />
              <span>{t('aliasAlert')} <code style={{ fontWeight: 700, padding: '2px 6px', background: 'rgba(0,0,0,0.2)', borderRadius: '4px' }}>{anonAlias}</code></span>
            </div>
          )}

          {displayedPosts.length === 0 ? (
            <p style={{ fontSize: '13px', color: 'var(--text-muted)', fontStyle: 'italic' }}>
              No conversations logged yet in this section. Create the first thread on the right!
            </p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {displayedPosts.map(post => (
                <div key={post.id} className="glass-card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                    <span style={{ 
                      fontSize: '11px', 
                      background: 'var(--glass-accent)', 
                      padding: '2px 8px', 
                      borderRadius: '4px',
                      color: 'var(--primary-light)',
                      fontWeight: 600
                    }}>
                      {post.category}
                    </span>
                    <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
                      Author: <strong style={{ color: post.anonymous ? 'var(--secondary)' : 'var(--text-primary)' }}>{post.userAlias}</strong>
                    </span>
                  </div>

                  <h3 style={{ fontSize: '16px', marginBottom: '8px' }}>{post.title}</h3>
                  <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '12px' }}>{post.content}</p>

                  <div style={{ display: 'flex', gap: '16px', borderTop: '1px solid var(--card-border)', paddingTop: '12px', fontSize: '12px', color: 'var(--text-muted)' }}>
                    <button style={{ background: 'transparent', border: 'none', color: 'inherit', display: 'flex', alignItems: 'center', gap: '4px', cursor: 'pointer' }}>
                      <ThumbsUp size={14} />
                      <span>{post.likes} Likes</span>
                    </button>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <MessageSquare size={14} />
                      <span>{post.replies?.length || 0} Replies</span>
                    </span>
                  </div>

                  {/* Replies sub-section */}
                  {post.replies && post.replies.length > 0 && (
                    <div style={{ marginTop: '12px', paddingLeft: '16px', borderLeft: '2px solid var(--primary-pastel)', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      {post.replies.map((rep, idx) => (
                        <div key={idx} style={{ fontSize: '13px', background: 'var(--glass-accent)', padding: '6px 10px', borderRadius: '4px' }}>
                          <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{rep.sender}:</span>{' '}
                          <span style={{ color: 'var(--text-secondary)' }}>{rep.text}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Add thread form */}
        <div className="glass-card">
          <h2 style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
            <PlusCircle size={20} style={{ color: 'var(--primary-light)' }} />
            Start Discussion
          </h2>
          
          <form onSubmit={handlePostSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div>
              <label htmlFor="postCategorySelect" style={{ display: 'block', marginBottom: '6px', fontSize: '14px', fontWeight: 600 }}>Category</label>
              <select 
                id="postCategorySelect"
                className="form-input" 
                value={category} 
                onChange={(e) => setCategory(e.target.value)}
              >
                <option value="General">General Wellness</option>
                <option value="PCOS Support">PCOS & Hormonal Care</option>
                <option value="Pregnancy">Pregnancy & Motherhood</option>
                <option value="Menopause">Menopause</option>
                <option value="Endometriosis">Endometriosis</option>
              </select>
            </div>

            <div>
              <label htmlFor="postTitleInput" style={{ display: 'block', marginBottom: '6px', fontSize: '14px', fontWeight: 600 }}>{t('title')}</label>
              <input 
                type="text" 
                id="postTitleInput"
                className="form-input" 
                placeholder="Brief summary of your topic..."
                value={title} 
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>

            <div>
              <label htmlFor="postContentTextarea" style={{ display: 'block', marginBottom: '6px', fontSize: '14px', fontWeight: 600 }}>{t('content')}</label>
              <textarea 
                id="postContentTextarea"
                className="form-input" 
                rows="5"
                placeholder="Share your details here. Be supportive and respectful..."
                style={{ resize: 'vertical', minHeight: '100px' }}
                value={content} 
                onChange={(e) => setContent(e.target.value)}
                required
              ></textarea>
            </div>

            <button type="submit" className="btn btn-primary" style={{ justifyContent: 'center' }} id="forumSubmitPostBtn">
              {activeTab === 'anonymous' ? t('postAnonymously') : t('createPost')}
            </button>
          </form>
        </div>

      </div>
    </div>
  );
};

export default CommunityForum;
