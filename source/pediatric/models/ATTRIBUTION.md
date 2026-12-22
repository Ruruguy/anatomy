# Baby cranium

作者：nevitdilmen（Nevit Dilmen）

來源：[NIH 3D，3DPX-003169，Version 2](https://3d.nih.gov/entries/3DPX-003169?version=2)

授權：[CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)

來源描述：13 個月幼兒、顱縫開放。此資料不代表 6 個月嬰兒、6 歲兒童或新生兒。來源摘要未明確提供影像方法、診斷或專家校核，本專案不宣稱其為正常標準或 NIH 認證。

GLB 原檔未修改；網頁只在顯示時旋轉、置中、等比縮放、改色。未平滑、補洞或減面，沒有增加或猜測骨塊標籤。

若分享模型或改作，須保留姓名標示、來源、授權與修改說明，並依 CC BY-SA 4.0 的相同方式分享條件處理。其他原創網站程式的授權不由這份模型授權說明自動決定。

取得於 2026-10-05；檔案校驗碼與下載路徑見 provenance.json。


# 新增研究來源模型（2026-10-26）

## PIPER：6 歲兒童行人模型

PIPER Child Pedestrian HBM 1.0.2；UCBL/Ifsttar、KTH、TU Berlin、PDB 等，足部來源含 CEESAR（CC BY 4.0）。https://gitlab.com/piper-project.org/child_pedestrian 。原始模型採 GNU GPL v3 或更新版本，附責任與 Open Science 條款；原文完整保存於 research-source/。

衍生 GLB 沿用原模型授權及附加條款。從原始有限元素節點與連接擷取外表面，四邊形對角剖為三角形；保留點位與部件名稱，僅轉換座標軸。未顯示梁元素、感測器及未具表面元素。這是生物力學模型的可視化，不是精細臨床圖譜。原始對應資料以 research-source/piper-6yo-source.tar.gz 提供，轉換程式在 ../tools/。

引用：Beillas et al., Development and performance of the PIPER scalable child human body models, Protection of Children in Cars (2016)；Peres, A pedestrian version of the PIPER 6 year old child model, IRCOBI (2018)。


# 醫學來源圖解（2026-10-29）

這些圖為通用解剖參照，並非特定月齡的兒童影像重建。原圖未改動像素；網頁提供平移、縮放及另寫的中文導讀。完整下載網址與 SHA256 見 ../reference-images/provenance.json。

- muscle-overview.webp：OpenStax, Anatomy and Physiology 2e，全身與肌束形態 · 圖 11.3。來源：https://openstax.org/books/anatomy-and-physiology-2e/pages/11-1-interactions-of-skeletal-muscles-their-fascicle-arrangement-and-their-lever-systems 。CC BY-NC-SA 4.0；原圖未修改。 https://creativecommons.org/licenses/by-nc-sa/4.0/
- muscle-abdominal.webp：OpenStax, Anatomy and Physiology 2e，腹壁與後腹壁 · 圖 11.16。來源：https://openstax.org/books/anatomy-and-physiology-2e/pages/11-4-axial-muscles-of-the-abdominal-wall-and-thorax 。CC BY-NC-SA 4.0；原圖未修改。 https://creativecommons.org/licenses/by-nc-sa/4.0/
- muscle-arm.webp：OpenStax, Anatomy and Physiology 2e，上臂與前臂 · 圖 11.25。來源：https://openstax.org/books/anatomy-and-physiology-2e/pages/11-5-muscles-of-the-pectoral-girdle-and-upper-limbs 。CC BY-NC-SA 4.0；原圖未修改。 https://creativecommons.org/licenses/by-nc-sa/4.0/
- muscle-thigh.webp：OpenStax, Anatomy and Physiology 2e，髖部與大腿 · 圖 11.29。來源：https://openstax.org/books/anatomy-and-physiology-2e/pages/11-6-appendicular-muscles-of-the-pelvic-girdle-and-lower-limbs 。CC BY-NC-SA 4.0；原圖未修改。 https://creativecommons.org/licenses/by-nc-sa/4.0/
- muscle-leg.webp：OpenStax, Anatomy and Physiology 2e，小腿前後側 · 圖 11.32。來源：https://openstax.org/books/anatomy-and-physiology-2e/pages/11-6-appendicular-muscles-of-the-pelvic-girdle-and-lower-limbs 。CC BY-NC-SA 4.0；原圖未修改。 https://creativecommons.org/licenses/by-nc-sa/4.0/
- digestive.jpg：National Institute of Diabetes and Digestive and Kidney Diseases, National Institutes of Health，完整消化系統 · NIDDK。來源：https://www.niddk.nih.gov/health-information/digestive-diseases/digestive-system-how-it-works 。NIDDK Media Library：可免費引用，請保留來源。 https://www.niddk.nih.gov/news/media-library
- urinary.jpg：National Institute of Diabetes and Digestive and Kidney Diseases, National Institutes of Health，完整尿路 · NIDDK。來源：https://www.niddk.nih.gov/health-information/urologic-diseases/urinary-tract-how-it-works 。NIDDK Media Library：可免費引用，請保留來源。 https://www.niddk.nih.gov/news/media-library

OpenStax 作者：J. Gordon Betts、Kelly A. Young、James A. Wise、Eddie Johnson、Brandon Poe、Dean H. Kruse、Oksana Korol、Jody E. Johnson、Mark Womble、Peter DeSaix；Anatomy and Physiology 2e（2022）。圖解素材及其衍生編排依 CC BY-NC-SA 4.0 分享；PIPER 與其他原有素材仍依各自授權。Access for free at https://openstax.org/books/anatomy-and-physiology-2e/pages/1-introduction 。

## 兒童腹部與骨盆 CT 重建
Jakob Wasserthal, University Hospital Basel. Dataset with segmentations of 117 important anatomical structures in 1939 CT images, v3.0.0, [Zenodo](https://doi.org/10.5281/zenodo.22688904), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). [Wasserthal et al., 2023](https://doi.org/10.1148/ryai.230024).
s1445 (6 years), 21 masks. Derived GLB under CC BY 4.0. Gaussian smoothing, marching cubes, decimation, teaching colors, recentered RAS to (-R,S,A). Padded scan boundaries are artificial closures. See models/ct-s1445.json for checksums. Rebuild with python3 tools/ctmesh.py MASK_FOLDER models/ct-s1445.glb using only the 21 named masks, numpy, nibabel, scipy, scikit-image, trimesh and fast-simplification.

## 兒童系統 CT 與新生兒 MRI
* Jakob Wasserthal, University Hospital Basel. [TotalSegmentator v3.0.0](https://doi.org/10.5281/zenodo.22688904), s2105, age 6, 4 mm slice thickness, [publication](https://doi.org/10.1148/ryai.230024). Separate from s1445. Partial segmentation only, no diagnostic status implied.
* Shi F, Yap PT, Wu G, Jia H, Gilmore JH, Lin W, Shen D. [Infant Brain Atlases from Neonates to 1- and 2-Year-Olds](https://doi.org/10.1371/journal.pone.0018746). [TemplateFlow UNCInfant](https://github.com/templateflow/tpl-UNCInfant), cohort 1, 95 neonates, 38.7–46.4 weeks postmenstrual age. [Cerebrum segmentation](https://templateflow.s3.amazonaws.com/tpl-UNCInfant/cohort-1/tpl-UNCInfant_cohort-1_res-1_desc-cerebrum_dseg.nii.gz), 10 CSF, 150 GM, 250 WM.
* Both sources and derived GLBs: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Cropped masks, smoothed, surfaced by marching cubes, centered, decimated and colored for teaching. See tools/rebuild-imaging.py (inputs maskss2105/ and unc.nii.gz) and models/{ct-trunk,unc-neonate}.json for hashes.
