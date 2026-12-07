import { useMemo } from "react";
import { LineupFeature } from "./LineupFeature";
import { ProfilesFeature } from "./ProfilesFeature";
import { StagesFeature } from "./StagesFeature";
import { AgendaFeature } from "./AgendaFeature";
import { CurriculumFeature } from "./CurriculumFeature";
import { TastingMenuFeature } from "./TastingMenuFeature";
import { TimedEntryFeature } from "./TimedEntryFeature";
import { SponsorsFeature } from "./SponsorsFeature";
import { MerchandiseFeature } from "./MerchandiseFeature";
import { NetworkingFeature } from "./NetworkingFeature";
import { DietaryAccessibilityFeature } from "./DietaryAccessibilityFeature";
import { DonationFeature } from "./DonationFeature";

/**
 * Event features rendered sequentially one after another (like About and Things to know),
 * without any sticky tabs navbar.
 */
export function EventFeatureTabs({ event, details }) {
  const category = event?.category || "MUSIC_ENTERTAINMENT";

  // Build list of features strictly for items that the organiser has actually filled in
  const availableFeatures = useMemo(() => {
    const list = [];

    // 1. Lineup
    const hasLineup = Boolean(
      details?.lineup?.headliner ||
      (Array.isArray(details?.lineup?.supporting) && details.lineup.supporting.length > 0) ||
      (Array.isArray(event?.lineup) && event.lineup.length > 0)
    );
    if (hasLineup) {
      list.push({
        id: "lineup",
        label: "Artist Lineup",
        component: <LineupFeature event={event} details={details} />,
      });
    }

    // 2. Profiles (Speakers / Instructors / Chefs / Curators)
    const profiles = details?.speakers || details?.instructors || details?.chefs || details?.curators;
    const hasProfiles = Array.isArray(profiles) && profiles.length > 0;
    if (hasProfiles) {
      list.push({
        id: "profiles",
        label: "Profiles",
        component: <ProfilesFeature event={event} details={details} />,
      });
    }

    // 3. Agenda / Schedule (Core Event Timeline)
    const hasSchedule = Boolean(
      (Array.isArray(details?.schedule?.days) && details.schedule.days.length > 0) ||
      (Array.isArray(details?.schedule) && details.schedule.length > 0) ||
      (Array.isArray(event?.schedule) && event.schedule.length > 0)
    );
    if (hasSchedule) {
      list.push({
        id: "agenda",
        label: "Schedule & Agenda",
        component: <AgendaFeature event={event} details={details} />,
      });
    }

    // 4. Stages & Acoustic Zones (Venue Spatial Layout)
    const hasStages = Array.isArray(details?.stages) && details.stages.length > 0;
    if (hasStages) {
      list.push({
        id: "stages",
        label: "Stages & Zones",
        component: <StagesFeature event={event} details={details} />,
      });
    }

    // 5. Curriculum & Syllabus (Workshops, Tech Bootcamps, Masterclasses)
    const explicitFeatures = details?.features;
    const hasCurriculum = Boolean(
      details?.curriculum ||
      details?.features?.curriculumSyllabus ||
      (!explicitFeatures && category === "EDUCATION")
    );
    if (hasCurriculum) {
      list.push({
        id: "curriculum",
        label: "Curriculum",
        component: <CurriculumFeature event={event} details={details} />,
      });
    }

    // 6. Tasting Menu (Food & Drink, Wine Tastings, Supper Clubs)
    const hasTasting = Boolean(
      details?.tastingMenu ||
      details?.features?.tastingMenu ||
      (!explicitFeatures && category === "FOOD_DRINK")
    );
    if (hasTasting) {
      list.push({
        id: "tasting",
        label: "Tasting Menu",
        component: <TastingMenuFeature event={event} details={details} />,
      });
    }

    // 7. Timed Entry Slots (Exhibitions, Galleries, Immersive Arts)
    const hasTimedEntry = Boolean(
      details?.timedEntry ||
      details?.timedEntrySlots ||
      details?.features?.timedEntrySlots ||
      (!explicitFeatures && category === "EXHIBITIONS")
    );
    if (hasTimedEntry) {
      list.push({
        id: "timedEntry",
        label: "Timed Slots",
        component: <TimedEntryFeature event={event} details={details} />,
      });
    }

    // 8. Networking & B2B Matchmaking (Attendee Collaboration)
    const hasNetworking = Boolean(
      details?.networking ||
      details?.features?.b2bNetworking ||
      (!explicitFeatures && category === "BUSINESS_TECH")
    );
    if (hasNetworking) {
      list.push({
        id: "networking",
        label: "Networking & Corp",
        component: <NetworkingFeature event={event} details={details} />,
      });
    }

    // 9. Official Merchandise (Merch & Apparel)
    const hasMerch = Boolean(
      (Array.isArray(details?.merchandise) && details.merchandise.length > 0) ||
      details?.features?.merchandisePreorder
    );
    if (hasMerch) {
      list.push({
        id: "merchandise",
        label: "Official Merch",
        component: <MerchandiseFeature event={event} details={details} />,
      });
    }

    // 10. Sponsors & Institutional Partners
    const hasSponsors = Boolean(
      (Array.isArray(details?.sponsors) && details.sponsors.length > 0) ||
      details?.features?.partnerSponsors ||
      (!explicitFeatures && event?.category === "BUSINESS_TECH")
    );
    if (hasSponsors) {
      list.push({
        id: "sponsors",
        label: "Partners & Sponsors",
        component: <SponsorsFeature event={event} details={details} />,
      });
    }

    // 11. Dietary & Venue Accessibility
    const hasDietaryAccess = Boolean(
      (Array.isArray(details?.dietaryOptions) && details.dietaryOptions.length > 0) ||
      (Array.isArray(details?.accessibility) && details.accessibility.length > 0) ||
      details?.features?.dietaryAndAccessibility
    );
    if (hasDietaryAccess) {
      list.push({
        id: "dietary",
        label: "Dietary & Access",
        component: <DietaryAccessibilityFeature event={event} details={details} />,
      });
    }

    // 12. Community Support & Donations
    const hasDonations = Boolean(
      details?.features?.donationBasedTickets ||
      details?.donationTiers?.length > 0
    );
    if (hasDonations) {
      list.push({
        id: "donations",
        label: "Community Support",
        component: <DonationFeature event={event} details={details} />,
      });
    }

    return list;
  }, [category, event, details]);

  if (availableFeatures.length === 0) {
    return null;
  }

  return (
    <div className="space-y-4 sm:space-y-5">
      {availableFeatures.map((feature) => (
        <div key={feature.id} className="w-full">
          {feature.component}
        </div>
      ))}
    </div>
  );
}

export const EventFeatures = EventFeatureTabs;
export default EventFeatureTabs;
