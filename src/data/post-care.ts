export type PostCareSection = {
  title: string;
  paragraphs?: readonly string[];
  items?: readonly string[];
};

export type PostCarePage = {
  slug: string;
  title: string;
  shortTitle: string;
  treatmentName: string;
  description: string;
  intro?: string;
  sections: readonly PostCareSection[];
  contactNote?: string;
  showRedLight?: boolean;
};

export const POST_CARE_PAGES = [
  {
    slug: 'hyfercator-post-care-instructions',
    title: 'Hyfrecator Post-Care Instructions',
    shortTitle: 'Hyfrecator Aftercare Instructions',
    treatmentName: 'Hyfrecator treatment',
    description: 'Hyfrecator aftercare instructions for RENU Medical Aesthetics patients in Stuart and Tequesta, including skincare, activity and sun protection.',
    sections: [
      {
        title: 'After your treatment',
        items: [
          'Do not pick, scrub, or disturb the treated area.',
          'If the area is red and irritated the next day, apply an antibiotic ointment or Aquaphor.',
          'Do not apply makeup after the treatment. If you are going back to work or need to be out in public, please let us know and we would be happy to apply mineral-based makeup for you.',
          'Do not exercise the day or night of your procedure.',
          'Avoid hot tubs and saunas, and stay out of the sun and tanning booths for 48 hours after your treatment.',
          'Wear sunblock with SPF 30 on the treated area if you plan to be in the sun during the next two weeks.',
          'If necessary, you may take Tylenol or Advil after the treatment; however, most people do not find this necessary.',
          'Over the next few days or weeks, the area may dry out, become brownish, and feel like a scab. Do not pick at it; allow the area to resolve naturally. Do not apply products with active ingredients or use scrubs on the treated area.'
        ]
      }
    ]
  },
  {
    slug: 'pcdc-dca-post-care-instructions',
    title: 'PCDC / DCA Post-Care Instructions',
    shortTitle: 'PCDC / DCA Injection Aftercare',
    treatmentName: 'PCDC / DCA injections',
    description: 'PCDC and DCA injection aftercare for RENU patients in Stuart and Tequesta, including expected swelling, icing, activity and when to call.',
    intro: 'Following your treatment, it is normal to experience some swelling and redness. You may also notice bruising, tenderness, numbness, or firmness in the treatment area. These effects typically resolve within seven days, although in some cases they may persist for up to 14 days.',
    sections: [
      {
        title: 'When to contact Dr. Barrett',
        paragraphs: ['If your symptoms continue beyond 10 days, or if you experience any of the following, please contact Dr. Barrett immediately:'],
        items: [
          'Difficulty swallowing',
          'Crusting or scabbing',
          'Noticeable asymmetry in your smile',
          'Any other unusual or concerning symptoms'
        ]
      },
      {
        title: 'Hydration and icing',
        paragraphs: [
          'Drink 8–10 glasses of water for three days after treatment.',
          'After your treatment, it is important to ice the area carefully to help reduce swelling and discomfort. Use an ice pack with a fabric side facing the skin, or wrap a soft plastic ice pack in a damp, thin towel to protect the skin.',
          'Apply the ice pack in short intervals—approximately 15 seconds on, followed by 15 seconds off. Avoid prolonged or aggressive icing, as this can lead to frostbite or skin damage.',
          'You may continue using a cold compress for up to 20 minutes per hour, repeating this hourly for up to three days as needed for comfort and swelling. Always be gentle with the treated area.'
        ]
      },
      {
        title: 'Activity and skincare',
        items: [
          'Do not participate in strenuous activity for two days following treatment.',
          'Do not scratch, pick, or traumatize the area in any way. However, you may massage the treated area twice a day for three days.',
          'You may apply your normal skincare regimen and sunscreen 24 hours after treatment.',
          'If the chin area was treated, sleep with your head elevated for at least two days.'
        ]
      }
    ],
    contactNote: 'Please contact Dr. Barrett at 772-919-1370 immediately if symptoms continue beyond 10 days or you experience any unusual or concerning symptoms.'
  },
  {
    slug: 'dermal-filler-post-care-instructions',
    title: 'Dermal Filler Post-Care Instructions',
    shortTitle: 'Dermal Filler Aftercare',
    treatmentName: 'Dermal filler treatment',
    description: 'Dermal filler aftercare instructions for RENU patients in Stuart and Tequesta, covering swelling, bruising, activity, skincare and follow-up care.',
    sections: [
      {
        title: 'After your treatment',
        items: [
          'If you have ever suffered from facial cold sores, please let the staff know. Dr. Barrett will prescribe a medication to minimize the occurrence after treatment.',
          'To help reduce swelling and minimize bruising, apply an ice pack or cold compress to the injection area after treatment, if needed.',
          'For the first few nights, sleep on your back as best as possible.',
          'It is normal for the injected area to feel firm for the first few days after treatment. The area will soften, leaving you with a natural-looking result.',
          'You may return to your normal routine immediately, except for aerobic exercise or hot yoga for 24 hours.',
          'Clean makeup may be applied gently shortly after treatment.',
          'Avoid aggressive scrubbing or rubbing of the injected area. Discontinue use of the Clarisonic brush for two weeks.',
          'Do not touch or massage injected areas unless instructed to do so by Dr. Barrett.',
          'Do not have massage or chiropractic sessions where your face is in a cradle, and do not have dental work for two weeks after treatment.',
          'Take BioSil Collagen Generator and/or Ancient Nutrition Collagen Enhancing Supplement daily.'
        ]
      },
      {
        title: 'Before your next treatment',
        paragraphs: [
          'Having a follow-up treatment before the product is fully dissipated will maintain your refreshed appearance. Dr. Barrett recommends scheduling maintenance appointments 6–12 months after treatment.',
          'One week before your next treatment, avoid taking St. John’s Wort, high doses of vitamin E supplements, and/or non-steroidal anti-inflammatory medications such as aspirin or ibuprofen. These may increase bruising and bleeding at the injection site.'
        ]
      }
    ],
    contactNote: 'Immediately report any worsening or persistent symptoms or side effects to Dr. Barrett at 772-919-1370.',
    showRedLight: true
  },
  {
    slug: 'botox-xeomin-dysport-post-care-instructions',
    title: 'Botox, Xeomin & Dysport Post-Care Instructions',
    shortTitle: 'Botox, Xeomin & Dysport Aftercare',
    treatmentName: 'Botox, Xeomin and Dysport treatment',
    description: 'Botox, Xeomin and Dysport aftercare for RENU patients in Stuart and Tequesta, including injection-site care, activity and follow-up guidance.',
    intro: 'These instructions apply after treatment with Botox, Dysport, or Xeomin.',
    sections: [
      {
        title: 'After your treatment',
        items: [
          'Do not rub the injection sites.',
          'Contract the injected muscles—smile, furrow, or raise your eyebrows—10 times every 15 minutes for one hour.',
          'Do not sweat excessively for 24 hours.',
          'Make sure to keep your follow-up appointment.'
        ]
      }
    ],
    contactNote: 'Immediately report any worsening or persistent symptoms or side effects to Dr. Barrett at 772-919-1370.',
    showRedLight: true
  },
  {
    slug: 'sculptra-post-care-instructions',
    title: 'Sculptra Post-Care Instructions',
    shortTitle: 'Sculptra Aftercare Instructions',
    treatmentName: 'Sculptra treatment',
    description: 'Sculptra aftercare instructions for RENU patients in Stuart and Tequesta, including the 5-5-5 massage rule, swelling and recovery guidance.',
    sections: [
      {
        title: 'The 5-5-5 massage rule',
        items: [
          'Massage the injected area with a light moisturizer for five minutes, five times a day, for five days. Failure to do so may result in nodules.'
        ]
      },
      {
        title: 'After your treatment',
        items: [
          'You may apply ice packs to the injected areas to decrease swelling and bruising during the first 24 hours.',
          'Avoid taking medications that contain aspirin, as they may increase the risk of bruising or bleeding. If you experience discomfort, Tylenol (acetaminophen) is safe to use and can help relieve post-treatment soreness.',
          'Stop anti-inflammatory medications and supplements for five days after the procedure.',
          'Avoid hot foods for the first few hours or until numbness wears off.',
          'Take BioSil Collagen Generator or Ancient Nutrition Collagen Enhancing Supplements daily.',
          'Increase protein intake with foods such as nuts and quinoa or with protein shakes.'
        ]
      }
    ],
    contactNote: 'Immediately report any worsening or persistent symptoms or side effects to Dr. Barrett at 772-919-1370.',
    showRedLight: true
  },
  {
    slug: 'coolpeel-laser-post-care-instructions',
    title: 'CoolPeel Laser Post-Care Instructions',
    shortTitle: 'CoolPeel Laser Aftercare',
    treatmentName: 'CoolPeel laser treatment',
    description: 'CoolPeel laser aftercare for RENU patients in Stuart and Tequesta, covering the first 24 hours, skincare, sun protection and expected downtime.',
    sections: [
      {
        title: 'Immediately after treatment',
        paragraphs: ['You should feel a warm or sunburn-like sensation that typically subsides after two to three hours.']
      },
      {
        title: 'First 24 hours',
        items: [
          'Do not touch the treated area without gloves. Clean glasses and sunglasses with alcohol before wearing them. Use cotton swabs if you need to itch or touch the skin.',
          'Four hours after treatment, you may use the Thermal Spring Water spray as often as needed. Keep the spray in the refrigerator so it is cool.',
          'Sleep with clean sheets and pillowcases, with the treated area elevated. Swelling—especially if the eyes were treated—can be expected and may last for up to seven days.',
          'Do not allow animals in the bed on the first night.',
          'The risk of infection is much lower with newer lasers; however, it is still present, especially during the first 24 hours.'
        ]
      },
      {
        title: '24 hours after treatment',
        items: [
          'Cleanse with a gentle cleanser (Avène Tolérance Cleansing Cream) and cool water, mist with Avène Thermal Spring Water, and apply Cicalfate cream. Repeat morning and night. Cicalfate and the spray may be reapplied as needed to keep the skin hydrated.',
          'Using the Thermal Spring Water spray when applying Cicalfate will help it absorb into the skin.',
          'Wear mineral, zinc-based sunscreen every morning and reapply as needed throughout the day. Keeping the skin protected while it heals is very important.',
          'Avoid direct sun exposure, intense workouts, and sweating.'
        ]
      },
      {
        title: '72 hours after treatment',
        items: [
          'You may begin to incorporate your regular skincare products. Avoid retinoids, AHAs, and vitamin C until the skin is completely healed from treatment, usually one to two weeks.',
          'You may continue to use Cicalfate after your other serums and creams until the skin is completely healed.',
          'It is typically okay to wear makeup three days after treatment. Make sure the makeup is clean and apply sunscreen first.'
        ]
      },
      {
        title: 'Prophylactic medications',
        items: [
          'Bactroban (mupirocin) ointment: For more aggressive treatments, a prescription antibiotic ointment may have been called in for you. Refer to your personalized post-care instructions for more detail. Beginning the morning after your treatment, use the ointment morning and night for three days.',
          'Valtrex or acyclovir tablets: For patients who have HSV-1 (cold sores), a prescription antiviral can be called in to help prevent an outbreak after laser treatment.'
        ]
      },
      {
        title: 'Anticipated downtime',
        items: [
          'Expect swelling and redness, similar to a sunburn, for one to two days. With a more aggressive treatment, expect the redness to last longer.',
          'You may return to outdoor activities 48 hours after treatment while wearing a wide-brimmed hat and SPF 50.',
          'The skin will feel rough, like sandpaper, for seven days after treatment. The neck and lower extremities may take up to two weeks.',
          'CoolPeel can be repeated monthly until the desired results are achieved. You may begin seeing results one to three months after treatment, with full results at six months.'
        ]
      },
      {
        title: 'Additional tips',
        items: [
          'Take BioSil Collagen Generator or Ancient Nutrition Collagen Enhancing Supplement daily.',
          'You may use eye drops if your eyes feel dry.',
          'On days four to five, the skin may start to flake and feel itchy. Keeping the skin hydrated will help.'
        ]
      }
    ],
    contactNote: 'Please contact Dr. Valerie Barrett, MD at 772-919-1370 if you are not getting better each day or if you have any questions or concerns after your treatment.'
  },
  {
    slug: 'microneedling-post-care-instructions',
    title: 'Microneedling Post-Care Instructions',
    shortTitle: 'Microneedling Aftercare',
    treatmentName: 'Facial microneedling treatment',
    description: 'Microneedling aftercare for RENU patients in Stuart and Tequesta, including makeup, sun exposure, skincare products and exercise after treatment.',
    intro: 'To support optimal healing and results following your microneedling treatment, please follow these post-procedure instructions.',
    sections: [
      {
        title: 'Avoid makeup for 24–48 hours',
        paragraphs: ['Allow your skin to breathe and heal by avoiding face makeup for at least 24–48 hours after treatment. The skin channels are open and highly sensitive. Using brushes or previously used applicators can introduce bacteria, increasing the risk of irritation or infection.']
      },
      {
        title: 'Avoid sun exposure',
        paragraphs: ['Do not expose your skin to direct sunlight immediately following your treatment. For the first 24 hours, do not apply sunscreen, as the skin channels remain open and may absorb harmful toxins found in some sunscreen formulas. After 24 hours, you may safely resume using clean, non-toxic sunscreen.']
      },
      {
        title: 'Avoid products with active ingredients',
        paragraphs: ['For the first few days after treatment, do not use skincare products containing the following active ingredients:'],
        items: [
          'Alpha hydroxy acids (AHAs)',
          'Beta hydroxy acids (BHAs)',
          'Retinol or retinoids',
          'Vitamin C, unless specifically recommended by your provider'
        ]
      },
      {
        title: 'Use collagen-stimulating products',
        paragraphs: [
          'Microneedling promotes collagen production, so it is important to nourish your skin with collagen-enhancing products. You will receive one sample of Skin Solution Active Serum to support healing. Continued use of collagen-boosting products throughout your treatment series is highly recommended.',
          'We also suggest adding a daily collagen supplement, such as BioSil Collagen Generator or Ancient Nutrition Collagen Enhancing Supplements, to help support your skin from the inside out during recovery.'
        ]
      },
      {
        title: 'Avoid sweating and exercise',
        paragraphs: ['To help prevent bacteria from entering the micro-channels, avoid intense workouts, saunas, and activities that cause heavy sweating for 48 hours after treatment. This helps reduce the risk of irritation or infection.']
      }
    ],
    contactNote: 'Immediately report any worsening or persistent symptoms or side effects to Dr. Barrett at 772-919-1370.'
  },
  {
    slug: 'hair-microneedling-exosomes-post-care-instructions',
    title: 'Hair Microneedling with Exosomes Post-Care Instructions',
    shortTitle: 'Hair Microneedling Aftercare',
    treatmentName: 'Hair microneedling with exosomes',
    description: 'Hair microneedling with exosomes aftercare for RENU patients, including scalp care, washing, sun exposure, exercise and treatment scheduling.',
    intro: 'To support optimal healing and results following your hair microneedling treatment with exosomes, please follow these post-procedure instructions.',
    sections: [
      {
        title: 'Day of your appointment',
        paragraphs: ['Come to your appointment with clean hair, washed either the night before or the morning of your visit, and with no product in it. Bring a hat to wear after your treatment.']
      },
      {
        title: 'Avoid sun exposure',
        paragraphs: ['Do not expose your scalp to direct sunlight immediately following your treatment. Wear a hat while your scalp is healing. A shower cap under your hat is recommended on the first day to help prevent contamination. You may wash your hair the morning after your treatment.']
      },
      {
        title: 'Avoid sweating and exercise',
        paragraphs: ['To help prevent bacteria from entering the micro-channels, avoid intense workouts, saunas, and activities that cause heavy sweating during the first day after treatment. This helps reduce the risk of irritation or infection.']
      },
      {
        title: 'Use collagen-stimulating products',
        paragraphs: [
          'Microneedling promotes collagen production, so it is important to nourish your skin with collagen-enhancing products.',
          'We suggest adding a daily collagen supplement, such as BioSil Collagen Generator or Ancient Nutrition Collagen Enhancing Supplements, to help support your skin from the inside out during recovery.'
        ]
      },
      {
        title: 'Recommended treatment schedule',
        paragraphs: ['For best results, a series of three treatments spaced one month apart is recommended, followed by a single maintenance treatment every six months.']
      }
    ],
    contactNote: 'Immediately report any worsening or persistent symptoms or side effects to Dr. Barrett at 772-919-1370.'
  }
] as const satisfies readonly PostCarePage[];

export function getPostCarePage(slug: string): PostCarePage | undefined {
  return POST_CARE_PAGES.find((page) => page.slug === slug);
}
