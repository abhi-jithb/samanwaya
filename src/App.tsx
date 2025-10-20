import { Calendar, Clock, MapPin, Users, Award, BookOpen, TrendingUp, Menu, X, IndianRupee, FileText, CheckCircle2, Cpu, Radio, Zap, Cog } from 'lucide-react';
import { useState, useEffect } from 'react';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const speakers = [
    { name: 'Dr. Shailesh Sivan', title: 'Principal AI Architect, Laennec AI India Pvt. Ltd.', image: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=400' },
    { name: 'Dr. Gopakumar G', title: 'Associate Prof of CSE, NIT Calicut', image: 'https://images.pexels.com/photos/5212345/pexels-photo-5212345.jpeg?auto=compress&cs=tinysrgb&w=400' },
    { name: 'Dr. Rajeevan P. P.', title: 'Professor of Avionics, IIST Trivandrum', image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=400' },
    { name: 'Dr. Jobin Francis', title: 'Associate Professor of ECE, IIT Palakkad', image: 'https://images.pexels.com/photos/3760263/pexels-photo-3760263.jpeg?auto=compress&cs=tinysrgb&w=400' },
    { name: 'Dr. Shine S. R.', title: 'Associate Professor, IIST Trivandrum', image: 'https://images.pexels.com/photos/3785079/pexels-photo-3785079.jpeg?auto=compress&cs=tinysrgb&w=400' },
  ];

  const tracks = [
    { icon: <Cpu className="w-8 h-8" />, title: 'Computer Science', desc: 'AI, ML, Data Science & Software Engineering', color: 'from-blue-500 to-cyan-500' },
    { icon: <Radio className="w-8 h-8" />, title: 'Electronics & Communication', desc: 'Signal Processing, IoT & Communication Systems', color: 'from-green-500 to-emerald-500' },
    { icon: <Zap className="w-8 h-8" />, title: 'Electrical & Electronics', desc: 'Power Systems, Automation & Control Engineering', color: 'from-orange-500 to-red-500' },
    { icon: <Cog className="w-8 h-8" />, title: 'Mechanical Engineering', desc: 'Design, Thermal Systems & Manufacturing', color: 'from-violet-500 to-purple-500' },
  ];

  const dates = [
    { date: '9 Jan 2026', event: 'Abstract Submission Deadline', icon: <FileText className="w-6 h-6" /> },
    { date: '16 Jan 2026', event: 'Acceptance Notification', icon: <CheckCircle2 className="w-6 h-6" /> },
    { date: '6 Feb 2026', event: 'Full Paper Submission', icon: <BookOpen className="w-6 h-6" /> },
    { date: '20 Feb 2026', event: 'Paper Acceptance Notification', icon: <Award className="w-6 h-6" /> },
    { date: '6-7 Mar 2026', event: 'Conference Days', icon: <Calendar className="w-6 h-6" /> },
  ];

  const registrationFees = [
    { category: 'UG/PG Students', fee: '500', icon: <Users className="w-6 h-6" /> },
    { category: 'Faculty/Research Scholars', fee: '1000', icon: <BookOpen className="w-6 h-6" /> },
    { category: 'Industry/R&D Professionals', fee: '2000', icon: <TrendingUp className="w-6 h-6" /> },
  ];

  const organizingCommittee = [
    { role: 'Patron', name: 'Dr. V. A. Arun Kumar', designation: 'Director, IHRD' },
    { role: 'Conference Chairperson', name: 'Prof. (Dr.) Smitha Dharan', designation: 'Principal, CE Karunagappally' },
    { role: 'Convenor', name: 'Dr. Ajil Kumar A', designation: 'Dean & Head, Dept. of ME' },
    { role: 'Co-convenor', name: 'Dr. Smitha P', designation: 'Associate Professor and Head, Dept. of CSE' },
  ];

  const coordinators = [
    'Prof. Deepa V S, Associate Professor, Dept. of ECE',
    'Prof. Sylish S. V., Assistant Professor, Dept. of ECE',
    'Prof. Savitha K P, Assistant Professor, Dept. of EEE',
    'Dr. Madhu A. K., Assistant Professor, Dept. of ME',
    'Dr. Jyothi R L, Assistant Professor, Dept. of CSE',
  ];

  const advisoryCommittee = [
    { name: 'Prof. Jyothi John', designation: 'Former Principal, CE Chengannur' },
    { name: 'Dr. Binu V P', designation: 'Associate Professor, Dept of CSE, Model Engineering College' },
    { name: 'Dr. Rajesh M V', designation: 'Principal, CE Poonjar' },
    { name: 'Dr. Jaya V L', designation: 'Principal, CE Chertala' },
    { name: 'Dr. Shailesh S', designation: 'Principal AI Architect, Laennec AI India Pvt. Ltd.' },
    { name: 'Dr. Madhu Kumar S D', designation: 'Professor, Dept of CSE, NIT Calicut' },
    { name: 'Dr. Vinod Chandra S S', designation: 'Professor, Dept of CSE, University of Kerala' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${scrollY > 50 ? 'bg-white/90 backdrop-blur-md shadow-lg' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center space-x-2">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-lg">
                S
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                SAMANWAYA '26
              </span>
            </div>

            <div className="hidden md:flex space-x-8">
              <a href="#about" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">About</a>
              <a href="#speakers" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">Speakers</a>
              <a href="#tracks" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">Tracks</a>
              <a href="#dates" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">Dates</a>
              <a href="#registration" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">Registration</a>
              <a href="#committee" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">Committee</a>
            </div>

            <button
              className="md:hidden text-gray-700"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden bg-white/95 backdrop-blur-md border-t">
            <div className="px-4 py-4 space-y-3">
              <a href="#about" className="block text-gray-700 hover:text-blue-600 transition-colors font-medium py-2" onClick={() => setIsMenuOpen(false)}>About</a>
              <a href="#speakers" className="block text-gray-700 hover:text-blue-600 transition-colors font-medium py-2" onClick={() => setIsMenuOpen(false)}>Speakers</a>
              <a href="#tracks" className="block text-gray-700 hover:text-blue-600 transition-colors font-medium py-2" onClick={() => setIsMenuOpen(false)}>Tracks</a>
              <a href="#dates" className="block text-gray-700 hover:text-blue-600 transition-colors font-medium py-2" onClick={() => setIsMenuOpen(false)}>Dates</a>
              <a href="#registration" className="block text-gray-700 hover:text-blue-600 transition-colors font-medium py-2" onClick={() => setIsMenuOpen(false)}>Registration</a>
              <a href="#committee" className="block text-gray-700 hover:text-blue-600 transition-colors font-medium py-2" onClick={() => setIsMenuOpen(false)}>Committee</a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 via-cyan-500/10 to-indigo-600/10"></div>

        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400/20 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-cyan-400/20 rounded-full blur-3xl animate-float-delayed"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
          <div className="animate-fade-in-up">
            <div className="inline-block mb-6">
              <div className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-6 py-2 rounded-full text-sm font-semibold shadow-lg">
                <span className="flex items-center space-x-2">
                  <Award className="w-4 h-4" />
                  <span>25 Years of Excellence</span>
                </span>
              </div>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-900 mb-6">
              SAMANWAYA <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">'26</span>
            </h1>

            <p className="text-xl sm:text-2xl text-gray-700 mb-8 max-w-3xl mx-auto font-medium">
              National Conference on Synergistic Advances in Engineering and Technology
            </p>

            <div className="flex flex-wrap justify-center gap-6 mb-12">
              <div className="flex items-center space-x-3 bg-white/80 backdrop-blur-sm px-6 py-3 rounded-2xl shadow-lg hover:shadow-xl transition-all hover:scale-105">
                <Calendar className="w-6 h-6 text-blue-600" />
                <span className="text-gray-800 font-semibold">6-7 March 2026</span>
              </div>

              <div className="flex items-center space-x-3 bg-white/80 backdrop-blur-sm px-6 py-3 rounded-2xl shadow-lg hover:shadow-xl transition-all hover:scale-105">
                <Clock className="w-6 h-6 text-cyan-600" />
                <span className="text-gray-800 font-semibold">9:00 AM - 5:00 PM</span>
              </div>

              <div className="flex items-center space-x-3 bg-white/80 backdrop-blur-sm px-6 py-3 rounded-2xl shadow-lg hover:shadow-xl transition-all hover:scale-105">
                <MapPin className="w-6 h-6 text-indigo-600" />
                <span className="text-gray-800 font-semibold">CEK Campus</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-8 py-4 rounded-xl font-semibold text-lg shadow-xl hover:shadow-2xl transition-all hover:scale-105 hover:from-blue-700 hover:to-cyan-600">
                Register Now
              </button>
              <button className="bg-white/90 backdrop-blur-sm text-gray-800 px-8 py-4 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all hover:scale-105 border-2 border-gray-200">
                View Schedule
              </button>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-gray-400 rounded-full flex justify-center">
            <div className="w-1.5 h-3 bg-gray-400 rounded-full mt-2 animate-scroll"></div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
              About the Conference
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-cyan-500 mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">About SAMANWAYA '26</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                Samanwaya – 26 is a national conference dedicated to encouraging collaboration and knowledge exchange among researchers, academicians, industry professionals, and students across diverse engineering disciplines.
              </p>
              <p className="text-gray-700 leading-relaxed">
                With a focus on Computer Science, Electronics and Communication, Electrical and Electronics, and Mechanical Engineering, the conference aims to be a forum for presenting cutting-edge innovations and exploring advancements in emerging technologies. By bringing together leaders and innovators, Samanwaya – 26 aims to catalyze interdisciplinary dialogue and inspire transformative solutions for the future.
              </p>
            </div>

            <div className="bg-gradient-to-br from-indigo-50 to-blue-50 rounded-2xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">About the Institute</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                College of Engineering Karunagappally, established under the Institute of Human Resources Development (IHRD)—a Government of Kerala undertaking—is a premier institution committed to delivering quality engineering education for over 25 years.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Affiliated to APJ Abdul Kalam Technological University (KTU) and approved by the All India Council for Technical Education (AICTE), the college is also accredited by the National Board of Accreditation (NBA). It offers undergraduate (B.Tech) programs in five core engineering disciplines and functions as a recognized research centre under KTU.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Speakers Section */}
      <section id="speakers" className="py-20 bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
              Keynote Speakers
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-cyan-500 mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {speakers.map((speaker, index) => (
              <div
                key={index}
                className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="relative overflow-hidden h-64">
                  <img
                    src={speaker.image}
                    alt={speaker.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                    {speaker.name}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{speaker.title}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tracks Section */}
      <section id="tracks" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
              Conference Tracks
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-cyan-500 mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {tracks.map((track, index) => (
              <div
                key={index}
                className="group relative bg-gradient-to-br from-white to-gray-50 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100 overflow-hidden"
              >
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${track.color} opacity-10 rounded-bl-full transform group-hover:scale-150 transition-transform duration-700`}></div>

                <div className="relative z-10">
                  <div className={`inline-flex p-4 bg-gradient-to-br ${track.color} rounded-xl text-white mb-4 shadow-lg group-hover:scale-110 transition-transform duration-500`}>
                    {track.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                    {track.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {track.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Important Dates Section */}
      <section id="dates" className="py-20 bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
              Important Dates
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-cyan-500 mx-auto rounded-full"></div>
          </div>

          <div className="max-w-3xl mx-auto space-y-6">
            {dates.map((item, index) => (
              <div
                key={index}
                className="group flex items-center bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-1 border border-gray-100"
              >
                <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-xl flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform duration-500">
                  {item.icon}
                </div>
                <div className="ml-6 flex-grow">
                  <p className="text-sm font-semibold text-blue-600 mb-1">{item.date}</p>
                  <p className="text-lg font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                    {item.event}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Registration Fee Section */}
      <section id="registration" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
              Registration Fee
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-cyan-500 mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {registrationFees.map((item, index) => (
              <div
                key={index}
                className="group relative bg-gradient-to-br from-white to-blue-50 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border-2 border-blue-100 overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-blue-500 to-cyan-500 opacity-10 rounded-bl-full transform group-hover:scale-150 transition-transform duration-700"></div>

                <div className="relative z-10 text-center">
                  <div className="inline-flex p-4 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-xl text-white mb-4 shadow-lg group-hover:scale-110 transition-transform duration-500">
                    {item.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">
                    {item.category}
                  </h3>
                  <div className="flex items-center justify-center text-4xl font-bold text-blue-600 mb-2">
                    <IndianRupee className="w-8 h-8" />
                    <span>{item.fee}</span>
                  </div>
                  <p className="text-gray-600 text-sm">per participant</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Committee Section */}
      <section id="committee" className="py-20 bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
              Organizing Committee
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-cyan-500 mx-auto rounded-full"></div>
          </div>

          <div className="space-y-12">
            {/* Leadership */}
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 border-b-2 border-blue-100 pb-4">Leadership</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {organizingCommittee.map((member, index) => (
                  <div key={index} className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 hover:shadow-lg transition-all duration-300">
                    <p className="text-sm font-semibold text-blue-600 mb-2">{member.role}</p>
                    <p className="text-lg font-bold text-gray-900 mb-1">{member.name}</p>
                    <p className="text-gray-600 text-sm">{member.designation}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Coordinators */}
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 border-b-2 border-blue-100 pb-4">Coordinators</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {coordinators.map((coordinator, index) => (
                  <div key={index} className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-xl p-4 hover:shadow-md transition-all duration-300">
                    <p className="text-gray-800 font-medium">{coordinator}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Advisory Committee */}
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 border-b-2 border-blue-100 pb-4">Advisory Committee</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {advisoryCommittee.map((member, index) => (
                  <div key={index} className="bg-gradient-to-br from-indigo-50 to-blue-50 rounded-xl p-4 hover:shadow-md transition-all duration-300">
                    <p className="text-gray-900 font-bold mb-1">{member.name}</p>
                    <p className="text-gray-600 text-sm">{member.designation}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-gradient-to-br from-gray-900 to-gray-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="flex items-center space-x-2 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-lg">
                  S
                </div>
                <span className="text-xl font-bold">SAMANWAYA '26</span>
              </div>
              <p className="text-gray-400 leading-relaxed">
                National Conference on Synergistic Advances in Engineering and Technology
              </p>
            </div>

            <div>
              <h3 className="text-lg font-bold mb-4">Quick Links</h3>
              <ul className="space-y-2">
                <li><a href="#about" className="text-gray-400 hover:text-white transition-colors">About</a></li>
                <li><a href="#speakers" className="text-gray-400 hover:text-white transition-colors">Speakers</a></li>
                <li><a href="#tracks" className="text-gray-400 hover:text-white transition-colors">Tracks</a></li>
                <li><a href="#dates" className="text-gray-400 hover:text-white transition-colors">Important Dates</a></li>
                <li><a href="#registration" className="text-gray-400 hover:text-white transition-colors">Registration</a></li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-bold mb-4">Contact</h3>
              <ul className="space-y-2 text-gray-400">
                <li>College of Engineering Karunagappally</li>
                <li>Kerala, India - 690544</li>
                <li>Phone: +91 xxx xxx xxxx</li>
                <li>Email: info@samanwaya.edu</li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-bold mb-4">Connect</h3>
              <div className="flex space-x-4">
                <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-gradient-to-br hover:from-blue-600 hover:to-cyan-500 rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                </a>
                <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-gradient-to-br hover:from-blue-600 hover:to-cyan-500 rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/></svg>
                </a>
                <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-gradient-to-br hover:from-blue-600 hover:to-cyan-500 rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-700 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm mb-4 md:mb-0">
              &copy; 2026 SAMANWAYA. All rights reserved. College of Engineering Karunagappally
            </p>
            <div className="flex items-center space-x-2 text-sm text-gray-400">
              <Award className="w-4 h-4 text-cyan-500" />
              <span>25 Years of Excellence in Engineering Education</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
