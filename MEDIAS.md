# Inventaire des médias — site CRéiACOM

Liste de toutes les images et vidéos utilisées sur le site, avec leur emplacement exact.

**Comment l'utiliser :** remplissez la colonne **Nouveau lien** pour chaque média à remplacer, et laissez-la vide pour garder le média actuel. Chaque média a un identifiant (`A01`, `V01`…) qui permet de s'y référer facilement.

Les numéros de ligne correspondent à l'état du code au 12/12/2026. S'ils ont bougé, l'identifiant et la colonne « Élément » suffisent à retrouver le média.

> **Attention :** une même image est souvent réutilisée à plusieurs endroits (par exemple, l'image `78877756…` apparaît 4 fois). Chaque emplacement a sa propre ligne, ce qui vous permet de mettre des images différentes partout.

---

## 1. Page d'accueil (`/`)

### 1.1 Hero — diaporama 3D

Images plein écran qui défilent avec l'effet d'onde. Format conseillé : **paysage, 1920 px de large minimum**, JPG ou PNG.

| ID | Élément | Fichier : ligne | Lien actuel | Nouveau lien |
|---|---|---|---|---|
| A01 | Slide 1 — « Assez Calme Pour Écouter Et Comprendre. » | `src/components/HeroSlider.tsx:18` | https://res.cloudinary.com/dh9lweo5j/image/upload/v1779132746/ChatGPT_Image_18_mai_2026_20_30_50_tzqu5v.png | |
| A02 | Slide 2 — « Assez Redoutable Pour Faire La Différence. » | `src/components/HeroSlider.tsx:23` | https://res.cloudinary.com/dh9lweo5j/image/upload/v1779144913/Gemini_Generated_Image_6bt4y86bt4y86bt4_jhfmhl.png | |
| A03 | Slide 3 — « Identité. Visuel. Tout Tient Ensemble. » | `src/components/HeroSlider.tsx:28` | https://res.cloudinary.com/dh9lweo5j/image/upload/v1779144919/Gemini_Generated_Image_5c4mrx5c4mrx5c4m_kemkfq.png | |
| A04 | Slide 4 — « Transformer Une Entreprise En Marque Vivante. » | `src/components/HeroSlider.tsx:33` | https://res.cloudinary.com/dh9lweo5j/image/upload/v1779146799/Gemini_Generated_Image_mi0y5bmi0y5bmi0y_wzizci.png | |
| A05 | Slide 5 — « 6 Ans. 100 Marques. Zéro Compromis. » | `src/components/HeroSlider.tsx:38` | https://res.cloudinary.com/dh9lweo5j/image/upload/v1779147559/Gemini_Generated_Image_hs33ywhs33ywhs33_huhydh.png | |
| A06 | Slide 6 — « Votre Marque Mérite D'Exister Vraiment. » | `src/components/HeroSlider.tsx:43` | https://res.cloudinary.com/dh9lweo5j/image/upload/v1779150518/Gemini_Generated_Image_qoh3vjqoh3vjqoh3_qflkao.png | |
| A07 | Texture de grain par-dessus le hero (effet décoratif) | `src/components/HeroSlider.tsx:614` | https://grainy-gradients.vercel.app/noise.svg | |

### 1.2 Portfolio — « Mes chefs-d'œuvre Récents »

**Image de couverture :** visible sur la carte du projet et en haut de la fiche du projet qui s'ouvre au clic. Format conseillé : **4:3, 1600 px de large**.

**Galerie :** images visibles uniquement dans la fiche du projet ouverte. Les 3 premières illustrent « Le Défi », « La Solution » et « L'Impact ». Toutes apparaissent ensuite dans « Exploration Visuelle ». Format conseillé : **1600 px de large**.

| ID | Élément | Fichier : ligne | Lien actuel | Nouveau lien |
|---|---|---|---|---|
| A08 | **Nova Brand Identity** — couverture | `src/App.tsx:66` | https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/78877756-9e45-410e-b630-78c3dfb8e94c_1600w.jpg | |
| A09 | Nova — galerie 1 (« Le Défi ») | `src/App.tsx:76` | https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/a6ea5042-fd78-4888-b5e1-47f268a0569b_800w.jpg | |
| A10 | Nova — galerie 2 (« La Solution ») | `src/App.tsx:77` | https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/7dbd394a-8f35-4340-9749-36a461b4da91_1600w.jpg | |
| A11 | Nova — galerie 3 (« L'Impact ») | `src/App.tsx:78` | https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/5c378e91-7649-4364-bbd7-133513a07804_1600w.jpg | |
| A12 | Nova — galerie 4 | `src/App.tsx:79` | https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/0b9d99d1-3705-4b36-932d-25442ce5d666_1600w.jpg | |
| A13 | Nova — galerie 5 | `src/App.tsx:80` | https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/58880c55-fe51-460d-bc01-e2338d3886cd_1600w.jpg | |
| A14 | **Custom Tech Gears** — couverture | `src/App.tsx:87` | https://lh3.googleusercontent.com/d/1AI7gUGmMrxnLw1JkedYAtAXUWwg2fqyX | |
| A15 | Custom Tech Gears — galerie 1 (« Le Défi ») | `src/App.tsx:97` | https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/0b9d99d1-3705-4b36-932d-25442ce5d666_1600w.jpg | |
| A16 | Custom Tech Gears — galerie 2 (« La Solution ») | `src/App.tsx:98` | https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/5c378e91-7649-4364-bbd7-133513a07804_1600w.jpg | |
| A17 | Custom Tech Gears — galerie 3 (« L'Impact ») | `src/App.tsx:99` | https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/7dbd394a-8f35-4340-9749-36a461b4da91_1600w.jpg | |
| A18 | **Eco-Luxe Visuals** — couverture | `src/App.tsx:106` | https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/5162c07d-8a65-4a42-9a8c-c48dbea36297_1600w.jpg | |
| A19 | Eco-Luxe — galerie 1 (« Le Défi ») | `src/App.tsx:116` | https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/58880c55-fe51-460d-bc01-e2338d3886cd_1600w.jpg | |
| A20 | Eco-Luxe — galerie 2 (« La Solution ») | `src/App.tsx:117` | https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/a6ea5042-fd78-4888-b5e1-47f268a0569b_800w.jpg | |
| A21 | Eco-Luxe — galerie 3 (« L'Impact ») | `src/App.tsx:118` | https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/5162c07d-8a65-4a42-9a8c-c48dbea36297_1600w.jpg | |
| A22 | **Vertex Systems** — couverture | `src/App.tsx:125` | https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/a6ea5042-fd78-4888-b5e1-47f268a0569b_800w.jpg | |
| A23 | Vertex — galerie 1 (« Le Défi ») | `src/App.tsx:135` | https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/78877756-9e45-410e-b630-78c3dfb8e94c_1600w.jpg | |
| A24 | Vertex — galerie 2 (« La Solution ») | `src/App.tsx:136` | https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/5c378e91-7649-4364-bbd7-133513a07804_1600w.jpg | |
| A25 | Vertex — galerie 3 (« L'Impact ») | `src/App.tsx:137` | https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/7dbd394a-8f35-4340-9749-36a461b4da91_1600w.jpg | |

### 1.3 Services — « Mes Solutions Créatives »

Deux images côte à côte qui changent selon le service sélectionné. Format conseillé : **portrait 4:5, 1000 px de large minimum**.

| ID | Élément | Fichier : ligne | Lien actuel | Nouveau lien |
|---|---|---|---|---|
| A26 | 01 Identité Visuelle & Branding — image gauche | `src/App.tsx:150` | https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/78877756-9e45-410e-b630-78c3dfb8e94c_1600w.jpg | |
| A27 | 01 Identité Visuelle & Branding — image droite | `src/App.tsx:151` | https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/a6ea5042-fd78-4888-b5e1-47f268a0569b_800w.jpg | |
| A28 | 02 Gadgets Premium Personnalisés — image gauche | `src/App.tsx:161` | https://lh3.googleusercontent.com/d/1AI7gUGmMrxnLw1JkedYAtAXUWwg2fqyX | |
| A29 | 02 Gadgets Premium Personnalisés — image droite | `src/App.tsx:162` | https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/0b9d99d1-3705-4b36-932d-25442ce5d666_1600w.jpg | |
| A30 | 03 Contenu UGC à Fort Impact — image gauche | `src/App.tsx:172` | https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/5162c07d-8a65-4a42-9a8c-c48dbea36297_1600w.jpg | |
| A31 | 03 Contenu UGC à Fort Impact — image droite | `src/App.tsx:173` | https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/58880c55-fe51-460d-bc01-e2338d3886cd_1600w.jpg | |
| A32 | 04 Conception Textile — image gauche | `src/App.tsx:183` | https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/c52ae567-2856-4299-923c-755d914e66c6_1600w.jpg | |
| A33 | 04 Conception Textile — image droite | `src/App.tsx:184` | https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/7dbd394a-8f35-4340-9749-36a461b4da91_1600w.jpg | |

### 1.4 Témoignages et réservation d'appel

Les photos des témoignages sont actuellement des photos génériques (Unsplash), qui ne correspondent pas aux vrais clients. Format conseillé : **carré, 200 × 200 px minimum**.

| ID | Élément | Fichier : ligne | Lien actuel | Nouveau lien |
|---|---|---|---|---|
| A34 | Photo dans la carte « Réserver un appel » (rond au-dessus du formulaire) | `src/App.tsx:1206` | https://lh3.googleusercontent.com/d/1QnQiOkuFy2TFrHUU88mMPVbqKw2rrSAF | |
| A35 | Avatar témoignage 1 — @mark_locus | `src/App.tsx:1167` | https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=100&h=100 | |
| A36 | Avatar témoignage 2 — @tonysa | `src/App.tsx:1172` | https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100&h=100 | |
| A37 | Avatar témoignage 3 — @johnbai | `src/App.tsx:1177` | https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100&h=100 | |
| A38 | Avatar témoignage 4 — @creative_mind | `src/App.tsx:1182` | https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100&h=100 | |

---

## 2. Page de vente Vidéo Pro IA (`/video-ia/`)

Tous les médias de cette page se trouvent dans `src/pages/video-ia/content.ts`.

**Vidéos :** chaque emplacement accepte une **image d'aperçu** (affichée avant la lecture) et une **vidéo**. Tant qu'aucune vidéo n'est fournie, le clic affiche « Démo bientôt disponible ».
- Format vidéo conseillé : **MP4 (H.264), moins de 15 Mo**. Le format 16:9 est l'idéal, mais le vertical 9:16 fonctionne aussi.
- Format d'aperçu conseillé : **image 4:3 ou 16:9, 1600 px de large**.
- Le lien vidéo doit mener directement au fichier `.mp4` (Cloudinary ou Supabase par exemple). Un lien YouTube ou Google Drive ne fonctionnera pas tel quel.

### 2.1 Hero — Showreel

| ID | Élément | Fichier : ligne | Lien actuel | Nouveau lien |
|---|---|---|---|---|
| B01 | Showreel — image d'aperçu | `src/pages/video-ia/content.ts:43` | https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/5162c07d-8a65-4a42-9a8c-c48dbea36297_1600w.jpg | |
| V01 | Showreel — **vidéo** | `src/pages/video-ia/content.ts:43` | *(aucune)* | |

### 2.2 Exemples — « Voyez ce que ça donne pour un business comme le vôtre »

Vous pouvez aussi changer le **titre** et le **secteur** de chaque exemple : le secteur crée automatiquement les filtres (Restaurant, École…). Indiquez-les dans la colonne « Nouveau lien » si besoin.

| ID | Élément | Fichier : ligne | Lien actuel | Nouveau lien |
|---|---|---|---|---|
| B02 | Exemple 1 « Présentation de restaurant » (Restaurant) — aperçu | `src/pages/video-ia/content.ts:48` | https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/78877756-9e45-410e-b630-78c3dfb8e94c_1600w.jpg | |
| V02 | Exemple 1 — **vidéo** | `src/pages/video-ia/content.ts:48` | *(aucune)* | |
| B03 | Exemple 2 « Rentrée scolaire » (École) — aperçu | `src/pages/video-ia/content.ts:49` | https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/a6ea5042-fd78-4888-b5e1-47f268a0569b_800w.jpg | |
| V03 | Exemple 2 — **vidéo** | `src/pages/video-ia/content.ts:49` | *(aucune)* | |
| B04 | Exemple 3 « Services de nettoyage » (Services) — aperçu | `src/pages/video-ia/content.ts:50` | https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/0b9d99d1-3705-4b36-932d-25442ce5d666_1600w.jpg | |
| V04 | Exemple 3 — **vidéo** | `src/pages/video-ia/content.ts:50` | *(aucune)* | |
| B05 | Exemple 4 « Lancement de collection » (Boutique) — aperçu | `src/pages/video-ia/content.ts:51` | https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/58880c55-fe51-460d-bc01-e2338d3886cd_1600w.jpg | |
| V05 | Exemple 4 — **vidéo** | `src/pages/video-ia/content.ts:51` | *(aucune)* | |
| B06 | Exemple 5 « Soirée événementielle » (Restaurant) — aperçu | `src/pages/video-ia/content.ts:52` | https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/7dbd394a-8f35-4340-9749-36a461b4da91_1600w.jpg | |
| V06 | Exemple 5 — **vidéo** | `src/pages/video-ia/content.ts:52` | *(aucune)* | |
| B07 | Exemple 6 « Nouveau produit en vitrine » (Boutique) — aperçu | `src/pages/video-ia/content.ts:53` | https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/5c378e91-7649-4364-bbd7-133513a07804_1600w.jpg | |
| V07 | Exemple 6 — **vidéo** | `src/pages/video-ia/content.ts:53` | *(aucune)* | |

> Vous pouvez ajouter ou retirer des exemples : il suffit de m'envoyer la liste souhaitée.

### 2.3 Témoignages

Les témoignages de la page de vente n'ont pas de photo pour l'instant : une initiale s'affiche à la place. Si vous fournissez une photo par client avec son témoignage, je l'ajouterai.

---

## 3. Médias présents dans le code mais **non affichés**

Ces médias existent dans le code mais n'apparaissent sur aucune page. Inutile de les remplacer, sauf si l'on décide de réactiver ces blocs.

| ID | Élément | Fichier : ligne | Lien actuel |
|---|---|---|---|
| X01 | Badge « +100 business me font confiance » — avatar 1 | `src/App.tsx:269` | https://i.pravatar.cc/100?img=32 |
| X02 | Badge « +100 business me font confiance » — avatar 2 | `src/App.tsx:270` | https://i.pravatar.cc/100?img=44 |
| X03 | Badge « +100 business me font confiance » — avatar 3 | `src/App.tsx:271` | https://i.pravatar.cc/100?img=47 |
| X04 | Témoignages en français (non affichés) — @client_marie | `src/App.tsx:193` | https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&h=150&auto=format&fit=crop |
| X05 | Témoignages en français (non affichés) — @thomas_ugc | `src/App.tsx:198` | https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=150&h=150&auto=format&fit=crop |
| X06 | Témoignages en français (non affichés) — @studio_kenza | `src/App.tsx:203` | https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=150&h=150&auto=format&fit=crop |
| X07 | Témoignages en français (non affichés) — @freelance_djo | `src/App.tsx:208` | https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150&h=150&auto=format&fit=crop |
| X08 | Témoignages en français (non affichés) — @brand_ines | `src/App.tsx:213` | https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150&h=150&auto=format&fit=crop |
| X09 | Témoignages en français (non affichés) — @content_marc | `src/App.tsx:218` | https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&h=150&auto=format&fit=crop |

> **À noter :** la page d'accueil affiche 4 témoignages en anglais (A35–A38), alors que 6 témoignages en français (X04–X09) existent dans le code sans être affichés. Si vous le souhaitez, je peux afficher les témoignages en français à la place.

---

## 4. Logo

Le logo `CR{éi}ACOM` n'est pas une image : il est écrit en texte (police Syne) dans le menu, le pied de page et l'animation de chargement. Il n'y a donc rien à remplacer ici, sauf si vous souhaitez utiliser un fichier logo (SVG ou PNG) à la place.

Le site n'a pas non plus de **favicon** (l'icône dans l'onglet du navigateur) ni d'**image de partage** (l'aperçu affiché quand on partage le lien sur WhatsApp ou Facebook). Je vous recommande d'en fournir une de chaque :
- **Favicon :** carré, 512 × 512 px, PNG ou SVG.
- **Image de partage :** 1200 × 630 px, JPG. Elle est particulièrement importante pour la page de vente, qui sera partagée sur WhatsApp et les réseaux.

| ID | Élément | Nouveau lien |
|---|---|---|
| L01 | Favicon (tout le site) | |
| L02 | Image de partage — page d'accueil | |
| L03 | Image de partage — page de vente Vidéo Pro IA | |
