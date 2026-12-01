import Image from 'next/image';
import type { TeamMember } from '@/lib/team';

/**
 * A team member's portrait, or their initials on navy when no photo is set.
 * `className` sets the size and shape (it must give the box a size); `initialsClassName` styles the fallback text.
 */
export default function Avatar({
  member,
  className,
  initialsClassName = 'font-display font-extrabold',
  sizes,
  priority = false,
}: {
  member: Pick<TeamMember, 'name' | 'initials' | 'photo'>;
  className: string;
  initialsClassName?: string;
  sizes: string;
  priority?: boolean;
}) {
  if (member.photo) {
    return (
      <span className={`relative block shrink-0 overflow-hidden bg-mist ${className}`}>
        <Image src={member.photo} alt={`Portrait of ${member.name}`} fill sizes={sizes} priority={priority} className="object-cover object-[50%_20%]" />
      </span>
    );
  }
  return (
    <span aria-hidden="true" className={`inline-flex shrink-0 items-center justify-center bg-navy text-white ${initialsClassName} ${className}`}>
      {member.initials}
    </span>
  );
}
