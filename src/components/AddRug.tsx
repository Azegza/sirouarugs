/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from 'react';
import { motion } from 'motion/react';
import { Upload, Camera, Sparkles, Check, ArrowRight, ArrowLeft, X } from 'lucide-react';
import { RugProduct, Weaver, Cooperative } from '../types';
import { WEAVERS, COOPERATIVES } from '../data/berberRugsData';

interface AddRugProps {
  lang: 'en' | 'fr' | 'gr';
  onAddRug: (product: RugProduct) => void;
  onCancel: () => void;
}

export default function AddRug({ lang, onAddRug, onCancel }: AddRugProps) {
  // Form State
  const [title, setTitle] = useState('');
  const [titleEn, setTitleEn] = useState('');
  const [category, setCategory] = useState('Taznakht');
  const [priceMAD, setPriceMAD] = useState(8500);
  const [dimensions, setDimensions] = useState('150 x 240 cm');
  const [origin, setOrigin] = useState('Région de Taznakht, Siroua mountains');
  const [material, setMaterial] = useState('100% Laine vierge de mouton de race "Siroua"');
  const [materialEn, setMaterialEn] = useState('100% Virgin Sheep Wool of the "Siroua" breed');
  const [description, setDescription] = useState('');
  const [descriptionEn, setDescriptionEn] = useState('');
  const [weaveTimeDays, setWeaveTimeDays] = useState(45);
  const [selectedWeaverKey, setSelectedWeaverKey] = useState('malika');
  const [selectedCoopKey, setSelectedCoopKey] = useState('elbaraka');

  // Image Upload States (multiple images support)
  const [uploadedImages, setUploadedImages] = useState<string[]>([]);
  const [isDragActive, setIsDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const translations = {
    en: {
      title: 'Submit a Rug Masterpiece',
      subtitle: 'Upload your hand-woven rug photography and list it directly in the marketplace.',
      formTitle: 'Rug Specifications',
      labelTitleFr: 'Rug Title (French)',
      labelTitleEn: 'Rug Title (English)',
      labelCategory: 'Style / Category',
      labelPrice: 'Price (MAD)',
      labelDimensions: 'Dimensions (e.g. 150 x 240 cm)',
      labelOrigin: 'Origin / Village (English)',
      labelMaterial: 'Materials Used (French)',
      labelMaterialEn: 'Materials Used (English)',
      labelDescriptionFr: 'Artisan Story / Description (French)',
      labelDescriptionEn: 'Artisan Story / Description (English)',
      labelWeaveTime: 'Days Weaving (By Hand)',
      labelWeaver: 'Artisan Weaver',
      labelCoop: 'Cooperative Partnership',
      imageUploadTitle: 'Upload Rug Photos',
      imageUploadDrag: 'Drag and drop your rug images here, or click to browse',
      imageUploadLimit: 'Supports JPEG, PNG, WebP. High resolution portrait or card-aspect ratio suggested.',
      btnSubmit: 'Publish Masterpiece',
      btnCancel: 'Cancel',
      successMsg: 'Rug successfully published!',
      stepInfo: 'Specifications',
      stepPhotos: 'Photography',
    },
    fr: {
      title: 'Soumettre un Chef-d\'œuvre',
      subtitle: 'Téléversez les photos de votre tapis tissé main et ajoutez-le directement dans la boutique.',
      formTitle: 'Spécifications du Tapis',
      labelTitleFr: 'Titre du Tapis (Français)',
      labelTitleEn: 'Titre du Tapis (Anglais)',
      labelCategory: 'Style / Catégorie',
      labelPrice: 'Prix (DH)',
      labelDimensions: 'Dimensions (ex. 150 x 240 cm)',
      labelOrigin: 'Origine / Village (Anglais)',
      labelMaterial: 'Matériaux Utilisés (Français)',
      labelMaterialEn: 'Matériaux Utilisés (Anglais)',
      labelDescriptionFr: 'Histoire / Description (Français)',
      labelDescriptionEn: 'Histoire / Description (Anglais)',
      labelWeaveTime: 'Jours de Tissage (À la main)',
      labelWeaver: 'Artisane Tisseuse',
      labelCoop: 'Coopérative Partenaire',
      imageUploadTitle: 'Téléverser des Photos',
      imageUploadDrag: 'Glissez et déposez vos photos de tapis ici, ou cliquez pour parcourir',
      imageUploadLimit: 'Formats acceptés : JPEG, PNG, WebP. Images haute résolution recommandées.',
      btnSubmit: 'Publier le Chef-d\'œuvre',
      btnCancel: 'Annuler',
      successMsg: 'Tapis publié avec succès !',
      stepInfo: 'Spécifications',
      stepPhotos: 'Photographie',
    },
    gr: {
      title: 'Teppich-Meisterwerk hinzufügen',
      subtitle: 'Laden Sie Ihre handgewebten Teppichfotos hoch und listen Sie sie direkt auf dem Marktplatz.',
      formTitle: 'Teppich-Spezifikationen',
      labelTitleFr: 'Teppichname (Französisch)',
      labelTitleEn: 'Teppichname (Englisch)',
      labelCategory: 'Stil / Kategorie',
      labelPrice: 'Preis (MAD)',
      labelDimensions: 'Maße (z.B. 150 x 240 cm)',
      labelOrigin: 'Herkunft / Dorf (Englisch)',
      labelMaterial: 'Verwendete Materialien (Französisch)',
      labelMaterialEn: 'Verwendete Materialien (Englisch)',
      labelDescriptionFr: 'Beschreibung / Geschichte (Französisch)',
      labelDescriptionEn: 'Beschreibung / Geschichte (Englisch)',
      labelWeaveTime: 'Handarbeitstage (Webdauer)',
      labelWeaver: 'Kunsthandwerkerin (Weberin)',
      labelCoop: 'Kooperative Partnerschaft',
      imageUploadTitle: 'Teppichfotos hochladen',
      imageUploadDrag: 'Teppichbilder per Drag & Drop hierher ziehen oder klicken zum Auswählen',
      imageUploadLimit: 'Unterstützt JPEG, PNG, WebP. Hohe Auflösung wird empfohlen.',
      btnSubmit: 'Meisterwerk veröffentlichen',
      btnCancel: 'Abbrechen',
      successMsg: 'Teppich erfolgreich veröffentlicht!',
      stepInfo: 'Spezifikationen',
      stepPhotos: 'Fotografie',
    }
  };

  const t = translations[lang] || translations.en;

  // Handles drag behavior
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setIsDragActive(true);
    } else if (e.type === "dragleave") {
      setIsDragActive(false);
    }
  };

  // Handles drop behavior
  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFiles(e.dataTransfer.files);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFiles(e.target.files);
    }
  };

  const handleFiles = (files: FileList) => {
    const fileArray = Array.from(files);
    
    fileArray.forEach(file => {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (reader.result) {
          setUploadedImages(prev => [...prev, reader.result as string]);
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const removeImage = (index: number) => {
    setUploadedImages(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!title || !titleEn) {
      alert(lang === 'fr' ? 'Veuillez saisir un titre de tapis.' : 'Please enter a rug title.');
      return;
    }

    if (uploadedImages.length === 0) {
      alert(lang === 'fr' ? 'Veuillez téléverser au moins une photo du tapis.' : 'Please upload at least one rug photo.');
      return;
    }

    // Generate unique ID and slug
    const id = `custom-rug-${Date.now()}`;
    const slug = titleEn.toLowerCase()
      .replace(/[^a-z0-9 ]/g, '')
      .replace(/\s+/g, '-');

    // Get selected weaver and cooperative entities
    const weaver = WEAVERS[selectedWeaverKey] || WEAVERS.malika;
    const cooperative = COOPERATIVES[selectedCoopKey] || COOPERATIVES.elbaraka;

    // Calculate approximate EUR & USD prices
    const priceEUR = Math.round(priceMAD * 0.093);
    const priceUSD = Math.round(priceMAD * 0.10);

    const newProduct: RugProduct = {
      id,
      title,
      titleEn,
      titleAr: 'سجادة بربرية فريدة ومطرزة يدوياً',
      slug,
      priceMAD,
      priceEUR,
      priceUSD,
      category,
      categorySlug: `tapis-${category.toLowerCase()}`,
      dimensions,
      origin,
      material,
      materialEn,
      dyes: [
        'Garance sauvage pour les rouges d\'argile',
        'Pelure de grenade séchée pour les jaunes d\'or',
        'Indigo pur et Saffron local'
      ],
      dyesEn: [
        'Wild Madder root for earth reds',
        'Dried pomegranate peel for golden yellows',
        'Pure fermented Indigo and local Saffron'
      ],
      description: description || 'Un tapis artisanal tissé à la main avec passion.',
      descriptionEn: descriptionEn || 'An artisan hand-woven rug woven with passion.',
      descriptionAr: 'سجادة بربرية أصيلة تم نسجها يدوياً بشغف كبير.',
      longDescription: description || 'Ce tapis d\'exception représente l\'expression spirituelle et artistique de son artisane, fabriqué à partir de laine fine mérinos du Siroua et teinte à la main.',
      longDescriptionEn: descriptionEn || 'This exceptional rug represents the spiritual and artistic expression of its weaver, crafted from fine Siroua merino wool dyed by hand.',
      images: uploadedImages,
      rating: 5.0,
      ratingCount: 1,
      stock: 1,
      weaver,
      cooperative,
      certificateNo: `MA-AM-2026-CUSTOM-${Math.floor(1000 + Math.random() * 9000)}`,
      weaveTimeDays,
      densityKnotM2: '120,000 nœuds / m² (Nœud berbère traditionnel fait main)'
    };

    onAddRug(newProduct);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12 text-left">
      {/* Back button */}
      <button
        onClick={onCancel}
        className="mb-8 flex items-center gap-2 text-sm font-semibold text-[#8F877C] hover:text-[#8E4432] transition-colors cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>{lang === 'fr' ? 'Retour au Marché' : lang === 'gr' ? 'Zurück zum Marktplatz' : 'Back to Marketplace'}</span>
      </button>

      {/* Header section */}
      <div className="mb-10 pb-6 border-b border-[#EAE6DF]">
        <div className="flex items-center gap-3 mb-2">
          <Sparkles className="w-5 h-5 text-safran" />
          <h1 className="font-serif text-3xl font-bold text-[#2D2A26]">{t.title}</h1>
        </div>
        <p className="text-sm text-[#7D766C] leading-relaxed max-w-2xl">{t.subtitle}</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-10">
        {/* Step 1: Photos upload with full drag & drop support */}
        <section className="bg-white border border-[#EAE6DF] rounded-2xl p-6 shadow-xs">
          <h2 className="font-serif text-lg font-bold text-[#2D2A26] mb-5 flex items-center gap-2">
            <Camera className="w-4.5 h-4.5 text-garance" />
            {t.imageUploadTitle}
          </h2>

          {/* Drag & Drop Field */}
          <div
            className={`border-2 border-dashed rounded-xl p-8 text-center transition-all cursor-pointer flex flex-col items-center justify-center ${
              isDragActive 
                ? 'border-garance bg-garance/2' 
                : 'border-[#DCD6CC] hover:border-garance bg-[#FAF9F5]'
            }`}
            onDragEnter={handleDrag}
            onDragOver={handleDrag}
            onDragLeave={handleDrag}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
          >
            <input
              ref={fileInputRef}
              type="file"
              multiple
              accept="image/*"
              className="hidden"
              onChange={handleFileChange}
            />
            
            <div className="p-3 bg-white rounded-full shadow-xs text-garance mb-3">
              <Upload className="w-6 h-6" />
            </div>
            
            <p className="text-sm font-bold text-[#2D2A26] mb-1.5">{t.imageUploadDrag}</p>
            <p className="text-xs text-[#8F877C] max-w-md leading-normal">{t.imageUploadLimit}</p>
          </div>

          {/* Uploaded Images Grid */}
          {uploadedImages.length > 0 && (
            <div className="mt-6">
              <h3 className="text-xs font-bold text-[#8F877C] uppercase tracking-wider mb-3">
                {lang === 'fr' ? 'Photos sélectionnées' : lang === 'gr' ? 'Ausgewählte Fotos' : 'Selected Photos'} ({uploadedImages.length})
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {uploadedImages.map((img, index) => (
                  <div key={index} className="relative aspect-[4/3] rounded-lg overflow-hidden border border-[#E1DCD4] group bg-neutral-100">
                    <img src={img} alt="Rug preview" className="w-full h-full object-cover" />
                    {index === 0 && (
                      <span className="absolute bottom-2 left-2 bg-garance text-white text-[9px] font-bold px-2 py-0.5 rounded shadow-sm">
                        {lang === 'fr' ? 'Principale' : 'Cover'}
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        removeImage(index);
                      }}
                      className="absolute top-2 right-2 bg-black/60 hover:bg-black text-white p-1 rounded-full text-xs opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* Step 2: Product information */}
        <section className="bg-white border border-[#EAE6DF] rounded-2xl p-6 shadow-xs space-y-6">
          <h2 className="font-serif text-lg font-bold text-[#2D2A26] border-b border-[#FAF9F5] pb-3 mb-2">
            {t.formTitle}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Title FR */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold text-[#5C564E] uppercase tracking-wider">{t.labelTitleFr}</label>
              <input
                type="text"
                required
                placeholder="ex. Tapis Taznakht d'Exception"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="px-4 py-2.5 rounded-lg border border-[#DCD6CC] bg-white focus:outline-none focus:border-garance focus:ring-1 focus:ring-garance text-sm text-[#2D2A26] transition-all"
              />
            </div>

            {/* Title EN */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold text-[#5C564E] uppercase tracking-wider">{t.labelTitleEn}</label>
              <input
                type="text"
                required
                placeholder="ex. Majestic Taznakht Wool Rug"
                value={titleEn}
                onChange={(e) => setTitleEn(e.target.value)}
                className="px-4 py-2.5 rounded-lg border border-[#DCD6CC] bg-white focus:outline-none focus:border-garance focus:ring-1 focus:ring-garance text-sm text-[#2D2A26] transition-all"
              />
            </div>

            {/* Category selection */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold text-[#5C564E] uppercase tracking-wider">{t.labelCategory}</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="px-4 py-2.5 rounded-lg border border-[#DCD6CC] bg-white focus:outline-none focus:border-garance text-sm text-[#2D2A26] cursor-pointer"
              >
                <option value="Taznakht">Taznakht</option>
                <option value="Zanafi">Zanafi</option>
                <option value="Kilim">Kilim</option>
                <option value="Boujad">Boujad</option>
                <option value="Azilal">Azilal</option>
              </select>
            </div>

            {/* Price MAD */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold text-[#5C564E] uppercase tracking-wider">{t.labelPrice}</label>
              <input
                type="number"
                min="1000"
                value={priceMAD}
                onChange={(e) => setPriceMAD(Number(e.target.value))}
                className="px-4 py-2.5 rounded-lg border border-[#DCD6CC] bg-white focus:outline-none focus:border-garance focus:ring-1 focus:ring-garance text-sm text-[#2D2A26] transition-all font-mono"
              />
            </div>

            {/* Dimensions */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold text-[#5C564E] uppercase tracking-wider">{t.labelDimensions}</label>
              <input
                type="text"
                placeholder="ex. 150 x 240 cm"
                value={dimensions}
                onChange={(e) => setDimensions(e.target.value)}
                className="px-4 py-2.5 rounded-lg border border-[#DCD6CC] bg-white focus:outline-none focus:border-garance focus:ring-1 focus:ring-garance text-sm text-[#2D2A26] transition-all font-mono"
              />
            </div>

            {/* Days Weaving */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold text-[#5C564E] uppercase tracking-wider">{t.labelWeaveTime}</label>
              <input
                type="number"
                min="5"
                value={weaveTimeDays}
                onChange={(e) => setWeaveTimeDays(Number(e.target.value))}
                className="px-4 py-2.5 rounded-lg border border-[#DCD6CC] bg-white focus:outline-none focus:border-garance focus:ring-1 focus:ring-garance text-sm text-[#2D2A26] transition-all font-mono"
              />
            </div>

            {/* Origin */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold text-[#5C564E] uppercase tracking-wider">{t.labelOrigin}</label>
              <input
                type="text"
                placeholder="ex. Taznakht Village, High Atlas"
                value={origin}
                onChange={(e) => setOrigin(e.target.value)}
                className="px-4 py-2.5 rounded-lg border border-[#DCD6CC] bg-white focus:outline-none focus:border-garance focus:ring-1 focus:ring-garance text-sm text-[#2D2A26] transition-all"
              />
            </div>

            {/* Weaver selector */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold text-[#5C564E] uppercase tracking-wider">{t.labelWeaver}</label>
              <select
                value={selectedWeaverKey}
                onChange={(e) => setSelectedWeaverKey(e.target.value)}
                className="px-4 py-2.5 rounded-lg border border-[#DCD6CC] bg-white focus:outline-none focus:border-garance text-sm text-[#2D2A26] cursor-pointer"
              >
                <option value="malika">Malika Ait Hadid (Ait Semgan)</option>
                <option value="fatima">Fatima Ouarzat (Asnakht)</option>
                <option value="zahra">Zahra Idrissi (Zanafi)</option>
              </select>
            </div>

            {/* Cooperative selector */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold text-[#5C564E] uppercase tracking-wider">{t.labelCoop}</label>
              <select
                value={selectedCoopKey}
                onChange={(e) => setSelectedCoopKey(e.target.value)}
                className="px-4 py-2.5 rounded-lg border border-[#DCD6CC] bg-white focus:outline-none focus:border-garance text-sm text-[#2D2A26] cursor-pointer"
              >
                <option value="elbaraka">Coopérative El Baraka</option>
                <option value="tithar">Coopérative Tithar du Siroua</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 pt-4 border-t border-[#F2F2F1]">
            {/* Description FR */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold text-[#5C564E] uppercase tracking-wider">{t.labelDescriptionFr}</label>
              <textarea
                rows={3}
                placeholder="Racontez la signification des symboles et l'histoire de cette pièce..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="px-4 py-2.5 rounded-lg border border-[#DCD6CC] bg-white focus:outline-none focus:border-garance focus:ring-1 focus:ring-garance text-sm text-[#2D2A26] transition-all leading-relaxed"
              />
            </div>

            {/* Description EN */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold text-[#5C564E] uppercase tracking-wider">{t.labelDescriptionEn}</label>
              <textarea
                rows={3}
                placeholder="Tell the story behind the weavers and symbols in English..."
                value={descriptionEn}
                onChange={(e) => setDescriptionEn(e.target.value)}
                className="px-4 py-2.5 rounded-lg border border-[#DCD6CC] bg-white focus:outline-none focus:border-garance focus:ring-1 focus:ring-garance text-sm text-[#2D2A26] transition-all leading-relaxed"
              />
            </div>
          </div>
        </section>

        {/* Action Buttons */}
        <div className="flex items-center justify-end gap-4">
          <button
            type="button"
            onClick={onCancel}
            className="px-6 py-3 bg-[#FAF9F5] hover:bg-[#FAF9F5]/80 text-[#5C564E] text-xs font-bold tracking-wider uppercase border border-[#DCD6CC] rounded-lg transition-colors cursor-pointer"
          >
            {t.btnCancel}
          </button>
          
          <button
            type="submit"
            className="px-7 py-3 bg-garance hover:bg-garance/95 text-white text-xs font-bold tracking-wider uppercase rounded-lg shadow-sm hover:shadow-md transition-all flex items-center gap-2 cursor-pointer"
          >
            <Check className="w-4 h-4" />
            <span>{t.btnSubmit}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
