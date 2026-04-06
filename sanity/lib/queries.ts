export const WEDDING_QUERY = `*[_type == "wedding"][0]{
  title,
  "slides": slides->{
    "images": images[].asset->url
  },
  "groom_bride": groom_bride->{
    groom_name,
    groom_dob,
    groom_bio,
    groom_position,
    "groom_image": groom_image.asset->url,
    groom_facebook,
    groom_instagram,
    groom_father_name,
    groom_mother_name,
    
    bride_name,
    bride_dob,
    bride_bio,
    bride_position,
    "bride_image": bride_image.asset->url,
    bride_facebook,
    bride_instagram,
    bride_father_name,
    bride_mother_name
  },
  "attendants": attendants->{
    "groomsmen": groomsmen[]{
      "avatar": avatar.asset->url,
      full_name,
      dob,
      bio,
      facebook,
      twitter,
      instagram
    },
    "bridesmaids": bridesmaids[]{
      "avatar": avatar.asset->url,
      full_name,
      dob,
      bio,
      facebook,
      twitter,
      instagram
    }
  },
  "love_story": love_story->{
    "stories": stories[]{
      "image": story_image.asset->url,
      "date": story_date,
      "title": story_title,
      "description": story_description
    }
  },
  "wedding_events": wedding_events->{
    "events": events[]{
      "image": event_image.asset->url,
      "date": event_date,
      "title": event_title,
      "description": event_description,
      "address": event_address,
      "map_url": event_address_url
    }
  },
  "album": album->{
    "images": images[].asset->url
  }
}`;