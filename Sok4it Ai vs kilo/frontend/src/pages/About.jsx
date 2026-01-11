import { useTranslation } from 'react-i18next';
import { Target, Eye, Heart, Users, Award, TrendingUp } from 'lucide-react';
import { useLanguageStore } from '../store/useStore';

const About = () => {
  const { t } = useTranslation();
  const { direction } = useLanguageStore();

  const values = [
    {
      icon: Heart,
      title: t('about.values.reliability'),
      description: direction === 'rtl' 
        ? 'نلتزم بوعودنا ونحافظ على ثقة عملائنا' 
        : 'We keep our promises and maintain customer trust',
      color: 'bg-red-500',
    },
    {
      icon: TrendingUp,
      title: t('about.values.speed'),
      description: direction === 'rtl' 
        ? 'نسعى دائماً لتوصيل شحناتكم في أسرع وقت' 
        : 'We always strive to deliver your shipments as fast as possible',
      color: 'bg-blue-500',
    },
    {
      icon: Award,
      title: t('about.values.safety'),
      description: direction === 'rtl' 
        ? 'سلامة شحناتكم هي أولويتنا القصوى' 
        : 'The safety of your shipments is our top priority',
      color: 'bg-green-500',
    },
    {
      icon: Users,
      title: t('about.values.transparency'),
      description: direction === 'rtl' 
        ? 'نتعامل بشفافية تامة في جميع خدماتنا' 
        : 'We operate with complete transparency in all our services',
      color: 'bg-purple-500',
    },
  ];

  const milestones = [
    {
      year: '2020',
      title: direction === 'rtl' ? 'تأسيس الشركة' : 'Company Founded',
      description: direction === 'rtl' 
        ? 'بدأنا رحلتنا في دمشق بفريق صغير وطموح كبير' 
        : 'Started our journey in Damascus with a small team and big ambitions',
    },
    {
      year: '2021',
      title: direction === 'rtl' ? 'التوسع الأول' : 'First Expansion',
      description: direction === 'rtl' 
        ? 'وصلنا إلى 10 مدن سورية رئيسية' 
        : 'Reached 10 major Syrian cities',
    },
    {
      year: '2022',
      title: direction === 'rtl' ? 'تطوير الخدمات' : 'Service Development',
      description: direction === 'rtl' 
        ? 'أطلقنا خدمة الشحن السريع والتتبع المباشر' 
        : 'Launched express shipping and live tracking services',
    },
    {
      year: '2023',
      title: direction === 'rtl' ? 'تغطية شاملة' : 'Full Coverage',
      description: direction === 'rtl' 
        ? 'أصبحنا نغطي جميع المدن السورية الرئيسية' 
        : 'Now covering all major Syrian cities',
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="gradient-hero text-white py-20 md:py-28">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              {t('about.title')}
            </h1>
            <p className="text-xl text-primary-100">
              {t('about.subtitle')}
            </p>
          </div>
        </div>
      </section>

      {/* About Content */}
      <section className="section bg-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <p className="text-lg text-gray-600 leading-relaxed text-center mb-12">
              {t('about.description')}
            </p>

            {/* Mission & Vision */}
            <div className="grid md:grid-cols-2 gap-8 mb-16">
              <div className="card bg-primary-50 border-2 border-primary-100">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-primary-500 rounded-xl flex items-center justify-center">
                    <Target className="w-6 h-6 text-white" />
                  </div>
                  <h2 className="text-2xl font-bold text-primary-500">
                    {t('about.mission.title')}
                  </h2>
                </div>
                <p className="text-gray-600 leading-relaxed">
                  {t('about.mission.description')}
                </p>
              </div>

              <div className="card bg-secondary-50 border-2 border-secondary-100">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-secondary-500 rounded-xl flex items-center justify-center">
                    <Eye className="w-6 h-6 text-white" />
                  </div>
                  <h2 className="text-2xl font-bold text-secondary-500">
                    {t('about.vision.title')}
                  </h2>
                </div>
                <p className="text-gray-600 leading-relaxed">
                  {t('about.vision.description')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {t('about.values.title')}
            </h2>
            <div className="w-24 h-1 bg-primary-500 mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <div key={index} className="card card-hover text-center">
                <div
                  className={`w-14 h-14 ${value.color} rounded-xl flex items-center justify-center mx-auto mb-4`}
                >
                  <value.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {value.title}
                </h3>
                <p className="text-gray-600 text-sm">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="section bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {direction === 'rtl' ? 'رحلتنا' : 'Our Journey'}
            </h2>
            <div className="w-24 h-1 bg-primary-500 mx-auto rounded-full" />
          </div>

          <div className="max-w-3xl mx-auto">
            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute top-0 bottom-0 left-1/2 w-0.5 bg-primary-200 transform -translate-x-1/2" />

              {milestones.map((milestone, index) => (
                <div
                  key={index}
                  className={`relative flex items-center mb-8 ${
                    index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
                  }`}
                >
                  {/* Content */}
                  <div className={`w-5/12 ${index % 2 === 0 ? 'text-end pe-8' : 'text-start ps-8'}`}>
                    <div className="card">
                      <span className="text-primary-500 font-bold text-lg">
                        {milestone.year}
                      </span>
                      <h3 className="text-xl font-bold text-gray-900 mt-1 mb-2">
                        {milestone.title}
                      </h3>
                      <p className="text-gray-600 text-sm">
                        {milestone.description}
                      </p>
                    </div>
                  </div>

                  {/* Center Dot */}
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-primary-500 rounded-full border-4 border-white shadow" />

                  {/* Empty Space */}
                  <div className="w-5/12" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="section bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {direction === 'rtl' ? 'فريقنا' : 'Our Team'}
            </h2>
            <div className="w-24 h-1 bg-primary-500 mx-auto rounded-full" />
            <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
              {direction === 'rtl' 
                ? 'فريق متخصص ومتفاني يعمل على مدار الساعة لضمان وصول شحناتكم بأمان' 
                : 'A dedicated and specialized team working around the clock to ensure your shipments arrive safely'}
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {[
              { count: '50+', label: direction === 'rtl' ? 'موظف' : 'Employees' },
              { count: '20+', label: direction === 'rtl' ? 'سائق توصيل' : 'Delivery Drivers' },
              { count: '10+', label: direction === 'rtl' ? 'فرع' : 'Branches' },
              { count: '24/7', label: direction === 'rtl' ? 'دعم فني' : 'Support' },
            ].map((stat, index) => (
              <div key={index} className="card text-center">
                <div className="text-3xl font-bold text-primary-500 mb-1">
                  {stat.count}
                </div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;