import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Calendar, Clock, ArrowRight } from 'lucide-react';
import { blogPosts, profile } from '../data/portfolio';
import { estimateReadTime } from '../utils/contact';

const Blog = () => {
    return (
        <section id="blog" className="section-padding relative border-t" style={{ backgroundColor: 'var(--bg-main)', borderColor: 'var(--border-main)' }}>
            <div className="container-custom">
                <motion.div
                    className="text-center mb-12 md:mb-14"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <h2 className="text-3xl md:text-5xl font-black mb-3 gradient-text">Latest Articles</h2>
                    <p className="max-w-xl mx-auto text-sm md:text-base" style={{ color: 'var(--text-muted)' }}>
                        Practical notes on web architecture, interface design, and building scalable applications.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-3 gap-6">
                    {blogPosts.map((post, idx) => (
                        <motion.article
                            key={post.slug}
                            initial={{ opacity: 0, y: 18 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.08 }}
                            className="group rounded-3xl overflow-hidden border hover:border-primary-500/40 transition-all shadow-sm hover:shadow-xl flex flex-col"
                            style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-main)' }}
                        >
                            <Link to={`/blog?post=${encodeURIComponent(post.slug)}`} className="flex flex-col h-full">
                                <div className="relative h-48 overflow-hidden">
                                    <img
                                        src={post.image}
                                        alt={post.title}
                                        loading="lazy"
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                    />
                                    <span className="absolute top-3 left-3 bg-primary-600 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow">
                                        {post.category}
                                    </span>
                                </div>

                                <div className="p-6 flex flex-col flex-1">
                                    <div className="flex items-center gap-4 text-[11px] font-medium mb-3" style={{ color: 'var(--text-muted)' }}>
                                        <span className="inline-flex items-center gap-1.5">
                                            <Calendar size={13} className="text-primary-500" />
                                            {post.date}
                                        </span>
                                        <span className="inline-flex items-center gap-1.5">
                                            <Clock size={13} className="text-primary-500" />
                                            {estimateReadTime(post.content)}
                                        </span>
                                    </div>

                                    <h3 className="text-lg font-black mb-2 group-hover:text-primary-500 transition-colors" style={{ color: 'var(--text-main)' }}>
                                        {post.title}
                                    </h3>
                                    <p className="text-sm leading-relaxed mb-5 line-clamp-2 flex-1" style={{ color: 'var(--text-muted)' }}>
                                        {post.excerpt}
                                    </p>

                                    <div
                                        className="pt-4 border-t flex items-center justify-between text-xs font-bold"
                                        style={{ borderColor: 'var(--border-main)', color: 'var(--text-main)' }}
                                    >
                                        <span style={{ color: 'var(--text-muted)' }}>By {profile.name}</span>
                                        <span className="inline-flex items-center gap-1 text-primary-500">
                                            Read <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                                        </span>
                                    </div>
                                </div>
                            </Link>
                        </motion.article>
                    ))}
                </div>

                <div className="mt-10 text-center">
                    <Link
                        to="/blog"
                        className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl border font-bold text-xs md:text-sm uppercase tracking-wider hover:border-primary-500 hover:text-primary-500 transition-colors"
                        style={{ color: 'var(--text-main)', borderColor: 'var(--border-main)', backgroundColor: 'var(--bg-surface)' }}
                    >
                        Browse All Articles <ArrowRight size={16} />
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default Blog;
