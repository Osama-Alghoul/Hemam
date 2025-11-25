'use client'

import React, { useRef, useState, useEffect } from "react";
import CountUp from "react-countup";
import { Card, CardContent } from "@/components/ui/card";

const AnimatedAchievementCard = ({
  targetValue,
  label,
  icon,
}: {
  targetValue: number;
  label: string;
  icon: React.ReactNode;
}) => {
  const cardRef = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setInView(true);
          observer.unobserve(cardRef.current);
        }
      },
      { threshold: 0.4 }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => {
      if (cardRef.current) {
        observer.unobserve(cardRef.current);
      }
    };
  }, []);

  return (
    <Card ref={cardRef} className="rounded-3xl">
      <CardContent className="p-8 text-center md:px-8 px-4">
        {icon}
        <h3 className="text-4xl font-bold text-primary mb-2">
          {inView ? (
            <CountUp
              start={0}
              end={targetValue}
              duration={2.5} 
              separator="," 
              useEasing={true}
            />
          ) : (
            "0"
          )}
        </h3>
        <p className="text-muted-foreground">{label}</p>
      </CardContent>
    </Card>
  );
};

export default AnimatedAchievementCard;
