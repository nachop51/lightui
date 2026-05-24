import * as React from 'react'
import { cn } from '../../utils/cn.ts'
import { card, type CardVariantProps } from './card.variants.ts'

export interface CardProps
  extends React.HTMLAttributes<HTMLDivElement>,
    CardVariantProps {}

const styles = card()

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, isHoverable, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(card({ isHoverable }).base(), className)}
      {...props}
    />
  ),
)
Card.displayName = 'Card'

export const CardHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn(styles.header(), className)} {...props} />
))
CardHeader.displayName = 'CardHeader'

export const CardTitle = React.forwardRef<
  HTMLHeadingElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <h3 ref={ref} className={cn(styles.title(), className)} {...props} />
))
CardTitle.displayName = 'CardTitle'

export const CardDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <p ref={ref} className={cn(styles.description(), className)} {...props} />
))
CardDescription.displayName = 'CardDescription'

export const CardBody = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn(styles.body(), className)} {...props} />
))
CardBody.displayName = 'CardBody'

export const CardFooter = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn(styles.footer(), className)} {...props} />
))
CardFooter.displayName = 'CardFooter'
