"use client";

import React from "react";
import { motion } from "framer-motion";
import styled from "styled-components";

const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "Food Blogger",
    review: "The flavors in this dish were absolutely incredible! One of the best meals I've had this year.",
    rating: 5,
    image: "https://randomuser.me/api/portraits/women/44.jpg"
  },
  {
    id: 2,
    name: "Michael Chen",
    role: "Restaurant Critic",
    review: "Perfectly balanced spices and textures. The presentation was as impressive as the taste.",
    rating: 4,
    image: "https://randomuser.me/api/portraits/men/32.jpg"
  },
  {
    id: 3,
    name: "Emma Rodriguez",
    role: "Local Guide",
    review: "Every bite was a delight. I'll definitely be recommending this place to all my friends!",
    rating: 5,
    image: "https://randomuser.me/api/portraits/women/68.jpg"
  }
];

const Testimonial = () => {
  return (
    <TestimonialContainer>
      <Title
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        What Our Customers Say
      </Title>
      <TestimonialGrid>
        {testimonials.map((testimonial, index) => (
          <TestimonialCard
            key={testimonial.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
            whileHover={{ y: -10, boxShadow: "0 15px 30px rgba(0,0,0,0.1)" }}
          >
            <ReviewText>&quot;{testimonial.review}&quot;</ReviewText>
            <Rating>
              {[...Array(5)].map((_, i) => (
                <Star key={i} filled={i < testimonial.rating}>
                  ★
                </Star>
              ))}
            </Rating>
            <UserInfo>
              <UserImage src={testimonial.image} alt={testimonial.name} />
              <div>
                <UserName>{testimonial.name}</UserName>
                <UserRole>{testimonial.role}</UserRole>
              </div>
            </UserInfo>
          </TestimonialCard>
        ))}
      </TestimonialGrid>
    </TestimonialContainer>
  );
};

// Styled components
const TestimonialContainer = styled.div`
  padding: 4rem 2rem;
  background: #f9f9f9;
  text-align: center;
`;

const Title = styled(motion.h2)`
  font-size: 2.5rem;
  margin-bottom: 3rem;
  color: #333;
  font-weight: 700;
`;

const TestimonialGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  max-width: 1200px;
  margin: 0 auto;
`;

const TestimonialCard = styled(motion.div)`
  background: white;
  padding: 2rem;
  border-radius: 15px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
  transition: all 0.3s ease;
`;

const ReviewText = styled.p`
  font-size: 1.1rem;
  line-height: 1.6;
  color: #555;
  margin-bottom: 1.5rem;
  font-style: italic;
`;

const Rating = styled.div`
  margin-bottom: 1.5rem;
`;

const Star = styled.span`
  color: ${props => (props.filled ? "#ffc107" : "#ddd")};
  font-size: 1.5rem;
`;

const UserInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

const UserImage = styled.img`
  width: 60px;
  height: 60px;
  border-radius: 50%;
  object-fit: cover;
  border: 3px solid #ff9f1c;
`;

const UserName = styled.h4`
  margin: 0;
  color: #333;
  font-size: 1.2rem;
`;

const UserRole = styled.p`
  margin: 0;
  color: #777;
  font-size: 0.9rem;
`;

export default Testimonial;