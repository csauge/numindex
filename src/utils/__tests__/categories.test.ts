import { describe, it, expect } from 'vitest';
import { CATEGORIES, TAG_TRANSLATIONS, CATEGORY_MAPPING, LOCALIZED_CATEGORY_SLUGS, getTagLabel } from '../categories';

describe('Categories mapping and translation', () => {
  it('has valid categories', () => {
    expect(CATEGORIES.evenement.en).toBe('Event');
  });

  it('has work subcategory in tools', () => {
    expect(CATEGORIES.outil.mandatoryTags).toContain('Travail');
    expect(TAG_TRANSLATIONS['Travail']).toBe('Work');
  });

  it('has publication subcategory in content with translation', () => {
    expect(CATEGORIES.contenu.mandatoryTags).toContain('Publication');
    expect(TAG_TRANSLATIONS['Publication']).toBe('Publication');
  });

  it('has portail subcategory in content with translation', () => {
    expect(CATEGORIES.contenu.mandatoryTags).toContain('Portail');
    expect(TAG_TRANSLATIONS['Portail']).toBe('Portal');
  });

  it('maps category URLs to valid internal category keys', () => {
    expect(CATEGORY_MAPPING['tools']).toBe('outil');
    expect(CATEGORY_MAPPING['outils']).toBe('outil');
    expect(CATEGORY_MAPPING['acteurs']).toBe('acteur');
    expect(CATEGORY_MAPPING['actors']).toBe('acteur');
  });

  it('provides correct localized canonical slugs', () => {
    expect(LOCALIZED_CATEGORY_SLUGS.fr.outil).toBe('outils');
    expect(LOCALIZED_CATEGORY_SLUGS.en.outil).toBe('tools');
    expect(LOCALIZED_CATEGORY_SLUGS.fr.evenement).toBe('evenements');
    expect(LOCALIZED_CATEGORY_SLUGS.en.evenement).toBe('events');
  });
});


describe('getTagLabel', () => {
  it('traduit en anglais et garde le français', () => {
    expect(getTagLabel('Coopérative', 'en')).toBe('Cooperative');
    expect(getTagLabel('Coopérative', 'fr')).toBe('Coopérative');
  });

  it('retourne le tag inconnu tel quel', () => {
    expect(getTagLabel('Inconnu', 'en')).toBe('Inconnu');
  });

  it('couvre tous les tags des catégories', () => {
    const tags = Object.values(CATEGORIES).flatMap(c => [...c.mandatoryTags, ...c.optionalTags]);
    for (const tag of tags) expect(TAG_TRANSLATIONS).toHaveProperty(tag);
  });
});
