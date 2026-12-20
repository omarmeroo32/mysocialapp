# mysocialapp

واجهة برمجية (REST API) لشبكة اجتماعية صغيرة: حسابات مع تأكيد بالبريد الإلكتروني، جلسات JWT، ملفات شخصية مع رفع صور، خلاصة منشورات بقواعد ظهور، تفاعلات، وطلبات صداقة.

مبنية بـ Node.js و TypeScript و Express 5 و MongoDB و Redis.

![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-20.6%2B-339933?logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express-5-000000?logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose%209-47A248?logo=mongodb&logoColor=white)
![Redis](https://img.shields.io/badge/Redis-6-DC382D?logo=redis&logoColor=white)

## نظرة عامة

mysocialapp مشروع backend فقط. يعرض JSON API فوق Express ونقطة GraphQL، ويخزّن البيانات في MongoDB، ويستخدم Redis للحالة قصيرة العمر: أكواد OTP، حدود إعادة الإرسال، الحظر المؤقت، وجلسات تسجيل الدخول.

الكود مقسّم إلى طبقات، فيبقى الـ handler رفيعًا وتبقى قواعد العمل قابلة للاختبار:

- **Controllers**: تقرأ الطلب، تشغّل التحقق، وتستدعي الـ service.
- **Services**: تحمل قواعد العمل (تدفقات المصادقة، ظهور المنشورات، التفاعلات).
- **Repositories**: تغلّف موديلات Mongoose خلف كلاس أساسي واحد صغير.
- **Models**: تعرّف الـ schemas والـ indexes والـ query hooks.

كل استجابة تستخدم نفس القالب:

```json
{
  "status": 200,
  "data": {},
  "message": "Success"
}
```

## التقنيات المستخدمة

| الطبقة | الاختيار |
| --- | --- |
| اللغة | TypeScript (strict، ويُترجم إلى CommonJS) |
| بيئة التشغيل | Node.js 20.6+ |
| HTTP | Express 5 |
| قاعدة البيانات | MongoDB مع Mongoose 9 |
| الكاش والجلسات | Redis 6 (مكتبة `redis`) |
| المصادقة | JSON Web Tokens (`jsonwebtoken`)، وتشفير كلمات المرور بـ bcrypt |
| التحقق من المدخلات | Zod |
| رفع الملفات | Multer (memory storage)، فحص magic number بـ `file-type`، AWS SDK v3 (S3) |
| البريد | Nodemailer عبر Gmail |
| GraphQL | `graphql` + `graphql-http` |

## المميزات

### الحسابات والمصادقة

- تسجيل حساب مع تشفير كلمة المرور بـ bcrypt وإرسال كود OTP من 6 أرقام بالبريد.
- أكواد OTP تُخزَّن مشفّرة في Redis بمدة صلاحية 5 دقائق، لا تُخزَّن نصًا صريحًا ولا في قاعدة البيانات.
- إعادة الإرسال محدودة (60 ثانية)، والمحاولات الفاشلة المتكررة تؤدي إلى حظر مؤقت متزايد.
- تسجيل الدخول يعيد access token صالحًا لمدة ساعة وrefresh token لمدة 7 أيام. كلاهما يحمل معرّف جلسة (`jti`) مخزّنًا في Redis لمدة 7 أيام، فيمكن إلغاء الجلسة من السيرفر قبل انتهاء التوكن.
- الـ middleware الخاص بالمصادقة يتحقق من التوكن، يحمّل المستخدم، يرفض الحسابات غير المؤكدة، ويتأكد أن الجلسة ما زالت موجودة في Redis.
- صلاحيات حسب الدور (`user`, `admin`, `superAdmin`) عبر middleware منفصل.
- استعادة كلمة المرور بكود OTP عبر البريد وبنفس حدود المحاولات.
- أرقام الهواتف مشفّرة عند التخزين بـ AES-256-CBC وتُفكّ تلقائيًا عبر schema getters.

### الملف الشخصي والوسائط

- رفع صورة الملف الشخصي عبر `PATCH /user/Image`.
- الملف يُستقبل في الذاكرة أولًا، ثم يُفحص نوعه الحقيقي من الـ magic number (`file-type`) بدلًا من الاعتماد على ترويسة `Content-Type`، ثم يُرفع إلى S3 بمفتاح مولّد غير قابل للتخمين.
- يوجد أيضًا وضع تخزين على القرص الصلب للتطوير المحلي.

### المنشورات

- إنشاء منشور بنص، أو حتى 5 صور، أو كليهما.
- ظهور لكل منشور: `public` أو `friends` أو `onlyme`.
- الإشارة إلى مستخدمين آخرين (tags) مع التحقق من وجود الحسابات قبل الحفظ.
- خيار `allowComments` لكل منشور.
- خلاصة بترقيم صفحات (`page`, `limit` بحد أقصى 50) مرتبة من الأحدث، ومفلترة باستعلام ظهور واحد فلا يرى المستخدم إلا ما يُسمح له برؤيته.
- حذف ناعم: المنشور وتعليقاته تُعلَّم بـ `deletedAt` بدل الحذف النهائي، و pre-hook في Mongoose يبعد المحذوف عن كل قراءة.
- التفاعلات (like, love, smile, angry, wow, sad) تُنفَّذ ذريًا عبر MongoDB update pipeline واحد، فإضافة التفاعل أو تغييره أو إزالته عملية واحدة دون تعارض قراءة وكتابة.

### الصداقة

- إرسال طلب صداقة، عرض الطلبات المعلّقة (الواردة والصادرة)، القبول أو الرفض.
- pre-save hook يمنع الطلبات المكررة والمتبادلة، فلا يصل مستخدمان إلى طلبين معلّقين متعارضين.

### التعليقات

- Schema للتعليقات مع ردود متسلسلة (مرجع `commentId` للأب)، وvirtuals لكل من `replies` و`repliesCount`، وتفاعلات، وحذف ناعم، وindex على `(postId, commentId, createdAt)`.

## مرجع الـ API

كل المسارات تتعامل بـ JSON. المسارات المحمية تحتاج `Authorization: Bearer <accessToken>`.

### المستخدمون `/user`

| Method | Path | Auth | الوصف |
| --- | --- | --- | --- |
| POST | `/user/signup` | لا | إنشاء حساب وإرسال كود التحقق |
| POST | `/user/confirmEmail` | لا | تأكيد الحساب بـ `{ email, otp }` |
| POST | `/user/resendOtp` | لا | إعادة إرسال كود التحقق |
| POST | `/user/resetPassword` | لا | إرسال كود استعادة كلمة المرور |
| PATCH | `/user/confirmPasswerd` | لا | تعيين كلمة مرور جديدة بـ `{ email, otp, passwerd }` |
| POST | `/user/login` | لا | تسجيل الدخول بـ `{ idntfair, passwerd }`، و`idntfair` هو البريد أو اسم المستخدم |
| GET | `/user/GitProfile` | نعم | إرجاع بيانات المستخدم الحالي |
| PATCH | `/user/Image` | نعم | رفع صورة الملف الشخصي (`multipart/form-data`، الحقل `file`) |
| POST | `/user/Send-Frind` | نعم | إرسال طلب صداقة `{ to }` |
| GET | `/user/Send-Frind` | نعم | عرض طلبات الصداقة المعلّقة |
| PATCH | `/user/Send-Frind` | نعم | قبول أو رفض طلب `{ frindReq, status }` |

### المنشورات `/posts`

| Method | Path | Auth | الوصف |
| --- | --- | --- | --- |
| POST | `/posts` | نعم | إنشاء منشور (`multipart/form-data`: `content`, `availability`, `allowComments`, `tags`, `attachments[]`) |
| GET | `/posts` | نعم | خلاصة بترقيم صفحات (`page`, `limit`, واختياريًا `userId`) |

### GraphQL

| Method | Path | الوصف |
| --- | --- | --- |
| ALL | `/graphql` | نقطة GraphQL يخدمها `graphql-http` |

مخطط GraphQL الحالي تجريبي (`sayHello`, `Numbers`, وحقل `mutationss`) لاختبار الإعداد. واجهة REST هي الأساس.

### مثال: إنشاء حساب، تسجيل دخول، ثم استدعاء مسار محمي

```bash
# 1. إنشاء حساب
curl -X POST http://localhost:3000/user/signup \
  -H "Content-Type: application/json" \
  -d '{
    "firstname": "Omar",
    "LastName": "Reda",
    "username": "omar",
    "email": "omar@example.com",
    "phone": "+201000000000",
    "passwerd": "Str0ngPassw0rd",
    "age": 22
  }'

# 2. تأكيد الكود الذي وصل بالبريد
curl -X POST http://localhost:3000/user/confirmEmail \
  -H "Content-Type: application/json" \
  -d '{"email": "omar@example.com", "otp": "123456"}'

# 3. تسجيل الدخول
curl -X POST http://localhost:3000/user/login \
  -H "Content-Type: application/json" \
  -d '{"idntfair": "omar", "passwerd": "Str0ngPassw0rd"}'

# 4. استخدام الـ access token
curl http://localhost:3000/user/GitProfile \
  -H "Authorization: Bearer <accessToken>"
```

## هيكل المشروع

```
src/
├── index.ts                  تطبيق Express والـ middleware وتركيب المسارات ومعالج الأخطاء
├── config.ts                 يقرأ كل الأسرار من process.env
├── Db/
│   ├── Mongoose.conected.ts  اتصال MongoDB
│   ├── Redis.connect.ts      عميل Redis
│   └── model/                مخططات Mongoose: user, Post, Comment, FrindRequst
├── Graph.Ql/                 ربط مخطط GraphQL
├── middelware/
│   ├── auth.ts               التحقق من JWT، فحص الجلسة، حماية الأدوار
│   └── validation.ts         التحقق من الطلبات بـ Zod
├── model/
│   ├── usermodel/            controller وservice وtypes وvalidation للمستخدم
│   ├── PostModel/            controller وservice وtypes وvalidation للمنشورات
│   └── CommentModel/         أنواع التعليقات
├── repo/                     repositories فوق موديلات Mongoose
└── utils/
    ├── aws/                  عميل S3 ودوال الرفع
    ├── email/                نقل Nodemailer وقالب OTP ومولّد الكود
    ├── multer/               إعداد الرفع وفحص magic number
    ├── security/             تشفير AES-256-CBC وتجزئة bcrypt
    └── redis.server.ts       بناء مفاتيح Redis
```

## التشغيل

### المتطلبات

- Node.js 20.6 أو أحدث (سكربت التشغيل يستخدم `--env-file`، و`--watch` لإعادة التحميل)
- قاعدة MongoDB (محلية أو Atlas)
- نسخة Redis
- S3 bucket ومستخدم IAM له صلاحية الكتابة
- حساب Gmail مع app password لإرسال أكواد OTP

### التثبيت

```bash
git clone https://github.com/omarmeroo32/mysocialapp.git
cd mysocialapp
npm install
```

### الإعداد

التطبيق يقرأ إعداداته من `config/.env`، وهو ملف مستبعد من git. أنشئه من الملف النموذجي:

```bash
mkdir -p config
cp .env.example config/.env
```

ثم املأ القيم:

| المتغير | مطلوب | الاستخدام |
| --- | --- | --- |
| `port` | نعم | منفذ HTTP الذي يستمع عليه السيرفر |
| `Db_Mongo_UrL` | نعم | رابط اتصال MongoDB |
| `Buffer` | نعم | مفتاح من 32 حرفًا يستخدمه AES-256-CBC لتشفير أرقام الهواتف |
| `ACCESS_TOKEN_SECRIT` | نعم | سر توقيع access tokens |
| `REFRESHTOKEN_TOKEN_SECRIT` | نعم | سر توقيع refresh tokens |
| `host_Redis` | نعم | مضيف Redis |
| `username_Redis` | نعم | اسم مستخدم Redis |
| `passwerd_Redos` | نعم | كلمة مرور Redis |
| `port_Redis` | لا | منفذ Redis، معرّف في الإعدادات |
| `EMAIL` | نعم | عنوان Gmail المستخدم لإرسال أكواد OTP |
| `PASS_EMAIL` | نعم | app password الخاص بـ Gmail |
| `REGIAN` | نعم | منطقة AWS |
| `BUCKUP_NAME` | نعم | S3 bucket للرفع |
| `ACCESS_KEY` | نعم | AWS access key id |
| `SECRIT_ACCESS_KEY` | نعم | AWS secret access key |
| `APPLICTION_NAME` | نعم | بادئة مفاتيح الكائنات المولّدة في S3 |
| `ACCESS_TOKEN`, `ACCESS_TOKEN_SECRET_KEY`, `END_POINT`, `BUCET_NAME`, `APPLICATION_NAME`, `PAUBLIC_URL` | لا | عميل Cloudflare R2، مكتوب ولم يُربط بمسار الرفع بعد |

أنشئ مفتاحًا لـ `Buffer` بدل اختراعه:

```bash
node -e "console.log(require('crypto').randomBytes(16).toString('hex'))"
```

### البناء والتشغيل

سكربت التشغيل ينفّذ الناتج المترجم في `dist/`، لذا أعد البناء بعد أي تعديل في `src/`:

```bash
npx tsc          # ترجمة src/ إلى dist/
npm start        # node --env-file=./config/.env --watch ./dist/index.js
```

يطبع السيرفر المنفذ الذي يستمع عليه بعد اتصال MongoDB.

## ملاحظات الأمان

- لا يوجد أي سر مرفوع في الكود. كل بيانات الاعتماد تُقرأ من `process.env` في `src/config.ts`، ومجلد `config/` وملف `.env` مستبعدان في `.gitignore`.
- كلمات المرور مشفّرة بـ bcrypt (cost 10)، وأكواد OTP تُشفَّر بنفس الطريقة قبل تخزينها.
- الـ access وrefresh tokens تحمل معرّف جلسة يُفحص في Redis مع كل طلب محمي، فيعمل تسجيل الخروج والإلغاء قبل انتهاء التوكن.
- الملفات المرفوعة تُفحص بـ magic number لا بنوع MIME المعلن، وتُخزَّن بمفاتيح مولّدة.
- أرقام الهواتف مشفّرة عند التخزين بـ AES-256-CBC مع IV عشوائي لكل قيمة.
- كل الطلبات التي تصل إلى مسار كتابة تمر عبر مخططات Zod بـ `strictObject`، فالحقول غير المعروفة تُرفض.

## الخطوات القادمة

- إتاحة مسارات التعليقات (إنشاء، عرض الردود، حذف) التي يدعمها الـ schema والـ repository بالفعل.
- ربط خدمات تعديل المنشور وحذفه والتفاعل معه بالمسارات؛ المنطق مكتوب لكن المسارات غير مركّبة بعد.
- استبدال مخطط GraphQL التجريبي بالمخطط الحقيقي بعد استقرار واجهة REST.
- إضافة اختبارات تكامل على MongoDB وRedis مؤقتين.
- إضافة سكربت `build` وDockerfile للنشر بأمر واحد.

## الترخيص

ISC
