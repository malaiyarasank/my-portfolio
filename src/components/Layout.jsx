import React from "react";

// Simple responsive container for consistent horizontal padding
export const Container = ({ children, className = "" }) => (
  <div className={`mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 ${className}`}>
    {children}
  </div>
);

// Reusable section wrapper with consistent spacing and id for navigation
export const Section = ({ id, eyebrow, title, kicker, children }) => {
  return (
    <section id={id} className="section-padding">
      <Container>
        <div className="mb-10 flex flex-col gap-3">
          {eyebrow && <p className="section-eyebrow">{eyebrow}</p>}
          {title && (
            <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
              <h2 className="section-title">{title}</h2>
              {kicker && (
                <p className="max-w-xl text-sm text-slate-400 md:text-right">
                  {kicker}
                </p>
              )}
            </div>
          )}
        </div>
        {children}
      </Container>
    </section>
  );
};

