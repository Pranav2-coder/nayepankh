import { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';

import galleryVolunteers from '../assets/images/gallery-volunteers.png';
import galleryEducation from '../assets/images/gallery-education.png';
import galleryFoodDrive from '../assets/images/gallery-food-drive.png';
import galleryCampaign from '../assets/images/gallery-campaign.png';
import galleryChildren from '../assets/images/gallery-children.png';
import galleryWomen from '../assets/images/gallery-women.png';

const galleryItems = [
  {
    id: 1,
    src: galleryVolunteers,
    caption: 'Community Tree Plantation Drive',
    alt: 'Volunteers planting trees in a community park during a tree plantation drive',
  },
  {
    id: 2,
    src: galleryEducation,
    caption: 'Education Support Program',
    alt: 'Children studying together in a classroom during the education support program',
  },
  {
    id: 3,
    src: galleryFoodDrive,
    caption: 'Weekly Food Distribution',
    alt: 'Volunteers distributing food packets to community members during weekly food drive',
  },
  {
    id: 4,
    src: galleryCampaign,
    caption: 'Health Awareness Campaign',
    alt: 'Health workers conducting a health awareness campaign in a local neighborhood',
  },
  {
    id: 5,
    src: galleryChildren,
    caption: "Children's Day Celebration",
    alt: 'Children celebrating with games and activities during a Children\'s Day event',
  },
  {
    id: 6,
    src: galleryWomen,
    caption: 'Women Skill Development Workshop',
    alt: 'Women learning new skills at a vocational training workshop',
  },
];

const GalleryItem = ({ item, index }) => {
  const itemRef = useRef(null);
  const isInView = useInView(itemRef, { once: true, margin: '-60px' });
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.figure
      ref={itemRef}
      className="relative mb-5 rounded-2xl overflow-hidden group cursor-pointer"
      style={{ breakInside: 'avoid' }}
      initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 40 }}
      animate={
        isInView
          ? { opacity: 1, y: 0 }
          : { opacity: 0, y: prefersReducedMotion ? 0 : 40 }
      }
      transition={{
        duration: 0.6,
        ease: [0.25, 0.46, 0.45, 0.94],
        delay: prefersReducedMotion ? 0 : index * 0.1,
      }}
      whileHover={prefersReducedMotion ? {} : { y: -4 }}
      role="group"
      aria-label={item.caption}
    >
      {/* Image with Hover Zoom */}
      <div className="overflow-hidden rounded-2xl">
        <motion.img
          src={item.src}
          alt={item.alt}
          className="w-full h-auto object-cover block"
          loading="lazy"
          decoding="async"
          whileHover={prefersReducedMotion ? {} : { scale: 1.05 }}
          transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
        />
      </div>

      {/* Caption Overlay */}
      <figcaption
        className="absolute inset-x-0 bottom-0 flex items-end p-5 sm:p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-400 pointer-events-none"
        style={{
          background:
            'linear-gradient(to top, rgba(0, 0, 0, 0.65) 0%, rgba(0, 0, 0, 0.25) 60%, transparent 100%)',
          minHeight: '40%',
        }}
        aria-hidden="false"
      >
        <span
          className="text-white font-medium tracking-wide"
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: 'clamp(0.875rem, 1.5vw, 1rem)',
          }}
        >
          {item.caption}
        </span>
      </figcaption>
    </motion.figure>
  );
};

const Gallery = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' });
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="gallery"
      className="section-padding bg-cream"
      aria-labelledby="gallery-heading"
      ref={sectionRef}
    >
      <div className="container-max">
        {/* Section Header */}
        <motion.div
          className="text-center mb-12 lg:mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{
            duration: 0.6,
            ease: 'easeOut',
          }}
        >
          <span
            className="section-label justify-center"
            aria-hidden="true"
          >
            Moments of Impact
          </span>
          <h2 id="gallery-heading" className="section-title mt-4">
            A Glimpse Into Our Journey
          </h2>
        </motion.div>

        {/* Masonry Grid */}
        <div
          className="gallery-masonry"
          style={{
            columns: '1',
            columnGap: '1.25rem',
          }}
        >
          {galleryItems.map((item, index) => (
            <GalleryItem key={item.id} item={item} index={index} />
          ))}
        </div>
      </div>

      {/* Responsive Masonry Styles */}
      <style>{`
        @media (min-width: 640px) {
          .gallery-masonry {
            columns: 2 !important;
          }
        }
        @media (min-width: 1024px) {
          .gallery-masonry {
            columns: 3 !important;
          }
        }
      `}</style>
    </section>
  );
};

export default Gallery;
