-- Create role enum for RBAC
CREATE TYPE public.app_role AS ENUM ('admin', 'faculty', 'student');

-- Create query category enum for chatbot
CREATE TYPE public.query_category AS ENUM ('admissions', 'fees', 'courses', 'hostel', 'library', 'academics', 'general');

-- Create fee status enum
CREATE TYPE public.fee_status AS ENUM ('paid', 'pending', 'overdue');

-- Create faculty role type enum
CREATE TYPE public.faculty_role_type AS ENUM ('teaching', 'non_teaching');

-- Profiles table
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  full_name TEXT,
  phone TEXT,
  address TEXT,
  avatar_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- User roles table (separate for security)
CREATE TABLE public.user_roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  role app_role NOT NULL DEFAULT 'student',
  UNIQUE (user_id, role)
);

-- Students table
CREATE TABLE public.students (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL UNIQUE,
  student_id TEXT UNIQUE NOT NULL,
  department TEXT NOT NULL,
  program TEXT NOT NULL,
  semester INTEGER DEFAULT 1,
  admission_year INTEGER NOT NULL,
  cgpa DECIMAL(3,2) DEFAULT 0.00,
  total_credits INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Faculty table
CREATE TABLE public.faculty (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL UNIQUE,
  faculty_id TEXT UNIQUE NOT NULL,
  department TEXT NOT NULL,
  designation TEXT NOT NULL,
  role_type faculty_role_type DEFAULT 'teaching',
  qualification TEXT,
  specialization TEXT,
  join_date DATE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Courses table
CREATE TABLE public.courses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  course_code TEXT UNIQUE NOT NULL,
  course_name TEXT NOT NULL,
  department TEXT NOT NULL,
  credits INTEGER NOT NULL,
  semester INTEGER NOT NULL,
  faculty_id UUID REFERENCES public.faculty(id),
  description TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Course registrations
CREATE TABLE public.course_registrations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id UUID REFERENCES public.students(id) ON DELETE CASCADE NOT NULL,
  course_id UUID REFERENCES public.courses(id) ON DELETE CASCADE NOT NULL,
  semester INTEGER NOT NULL,
  academic_year TEXT NOT NULL,
  grade TEXT,
  grade_points DECIMAL(3,2),
  status TEXT DEFAULT 'registered',
  registered_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(student_id, course_id, academic_year)
);

-- Timetable
CREATE TABLE public.timetable (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  course_id UUID REFERENCES public.courses(id) ON DELETE CASCADE NOT NULL,
  day_of_week INTEGER NOT NULL CHECK (day_of_week >= 0 AND day_of_week <= 6),
  start_time TIME NOT NULL,
  end_time TIME NOT NULL,
  room TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Fee structure
CREATE TABLE public.fee_structure (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  program TEXT NOT NULL,
  semester INTEGER NOT NULL,
  tuition_fee DECIMAL(10,2) NOT NULL,
  hostel_fee DECIMAL(10,2) DEFAULT 0,
  library_fee DECIMAL(10,2) DEFAULT 0,
  lab_fee DECIMAL(10,2) DEFAULT 0,
  miscellaneous_fee DECIMAL(10,2) DEFAULT 0,
  academic_year TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(program, semester, academic_year)
);

-- Fee payments
CREATE TABLE public.fee_payments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id UUID REFERENCES public.students(id) ON DELETE CASCADE NOT NULL,
  semester INTEGER NOT NULL,
  academic_year TEXT NOT NULL,
  amount DECIMAL(10,2) NOT NULL,
  status fee_status DEFAULT 'pending',
  due_date DATE NOT NULL,
  paid_date DATE,
  payment_method TEXT,
  transaction_id TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Hostel
CREATE TABLE public.hostel (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id UUID REFERENCES public.students(id) ON DELETE CASCADE NOT NULL UNIQUE,
  hostel_name TEXT NOT NULL,
  room_number TEXT NOT NULL,
  room_type TEXT DEFAULT 'shared',
  mess_plan TEXT DEFAULT 'regular',
  check_in_date DATE,
  status TEXT DEFAULT 'active',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Library books
CREATE TABLE public.library_books (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  isbn TEXT UNIQUE,
  title TEXT NOT NULL,
  author TEXT NOT NULL,
  publisher TEXT,
  category TEXT,
  total_copies INTEGER DEFAULT 1,
  available_copies INTEGER DEFAULT 1,
  location TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Library transactions
CREATE TABLE public.library_transactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id UUID REFERENCES public.students(id) ON DELETE CASCADE NOT NULL,
  book_id UUID REFERENCES public.library_books(id) ON DELETE CASCADE NOT NULL,
  issue_date DATE NOT NULL DEFAULT CURRENT_DATE,
  due_date DATE NOT NULL,
  return_date DATE,
  fine_amount DECIMAL(10,2) DEFAULT 0,
  status TEXT DEFAULT 'issued',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Chatbot queries (categorized)
CREATE TABLE public.chatbot_queries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  user_role app_role,
  category query_category NOT NULL,
  query_text TEXT NOT NULL,
  response_text TEXT,
  resolution_status TEXT DEFAULT 'pending',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  resolved_at TIMESTAMPTZ
);

-- SGPA history for charts
CREATE TABLE public.sgpa_history (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id UUID REFERENCES public.students(id) ON DELETE CASCADE NOT NULL,
  semester INTEGER NOT NULL,
  academic_year TEXT NOT NULL,
  sgpa DECIMAL(3,2) NOT NULL,
  credits_earned INTEGER NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(student_id, semester, academic_year)
);

-- Announcements
CREATE TABLE public.announcements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  target_role app_role,
  department TEXT,
  created_by UUID REFERENCES auth.users(id),
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  expires_at TIMESTAMPTZ
);

-- Enable RLS on all tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.students ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.faculty ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.courses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.course_registrations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.timetable ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.fee_structure ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.fee_payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.hostel ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.library_books ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.library_transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.chatbot_queries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.sgpa_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.announcements ENABLE ROW LEVEL SECURITY;

-- Security definer function to check roles
CREATE OR REPLACE FUNCTION public.has_role(_user_id UUID, _role app_role)
RETURNS BOOLEAN
LANGUAGE SQL
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.user_roles
    WHERE user_id = _user_id
      AND role = _role
  )
$$;

-- Function to get user's role
CREATE OR REPLACE FUNCTION public.get_user_role(_user_id UUID)
RETURNS app_role
LANGUAGE SQL
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT role FROM public.user_roles WHERE user_id = _user_id LIMIT 1
$$;

-- Trigger to create profile and default role on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name)
  VALUES (NEW.id, NEW.email, NEW.raw_user_meta_data ->> 'full_name');
  
  INSERT INTO public.user_roles (user_id, role)
  VALUES (NEW.id, 'student');
  
  RETURN NEW;
END;
$$;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Update timestamp trigger
CREATE OR REPLACE FUNCTION public.update_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$;

CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON public.profiles FOR EACH ROW EXECUTE FUNCTION public.update_updated_at();
CREATE TRIGGER update_students_updated_at BEFORE UPDATE ON public.students FOR EACH ROW EXECUTE FUNCTION public.update_updated_at();
CREATE TRIGGER update_faculty_updated_at BEFORE UPDATE ON public.faculty FOR EACH ROW EXECUTE FUNCTION public.update_updated_at();
CREATE TRIGGER update_fee_payments_updated_at BEFORE UPDATE ON public.fee_payments FOR EACH ROW EXECUTE FUNCTION public.update_updated_at();
CREATE TRIGGER update_hostel_updated_at BEFORE UPDATE ON public.hostel FOR EACH ROW EXECUTE FUNCTION public.update_updated_at();

-- RLS Policies

-- Profiles: Users can view/edit their own profile, admins/faculty can view all
CREATE POLICY "Users can view own profile" ON public.profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON public.profiles FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Admins can view all profiles" ON public.profiles FOR SELECT USING (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Faculty can view all profiles" ON public.profiles FOR SELECT USING (public.has_role(auth.uid(), 'faculty'));

-- User roles: Only admins can manage roles, users can view their own
CREATE POLICY "Users can view own role" ON public.user_roles FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Admins can manage roles" ON public.user_roles FOR ALL USING (public.has_role(auth.uid(), 'admin'));

-- Students: Students can view/edit their own, faculty/admin can view all
CREATE POLICY "Students can view own data" ON public.students FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Students can update own data" ON public.students FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Admins can manage students" ON public.students FOR ALL USING (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Faculty can view students" ON public.students FOR SELECT USING (public.has_role(auth.uid(), 'faculty'));

-- Faculty: Faculty can view/edit their own, admin can manage all
CREATE POLICY "Faculty can view own data" ON public.faculty FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Faculty can update own data" ON public.faculty FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Admins can manage faculty" ON public.faculty FOR ALL USING (public.has_role(auth.uid(), 'admin'));

-- Courses: All authenticated users can view
CREATE POLICY "Authenticated users can view courses" ON public.courses FOR SELECT TO authenticated USING (true);
CREATE POLICY "Admins can manage courses" ON public.courses FOR ALL USING (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Faculty can manage courses" ON public.courses FOR ALL USING (public.has_role(auth.uid(), 'faculty'));

-- Course registrations: Students see own, faculty/admin see all
CREATE POLICY "Students can view own registrations" ON public.course_registrations FOR SELECT 
  USING (student_id IN (SELECT id FROM public.students WHERE user_id = auth.uid()));
CREATE POLICY "Students can manage own registrations" ON public.course_registrations FOR INSERT 
  WITH CHECK (student_id IN (SELECT id FROM public.students WHERE user_id = auth.uid()));
CREATE POLICY "Admins can manage registrations" ON public.course_registrations FOR ALL USING (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Faculty can view registrations" ON public.course_registrations FOR SELECT USING (public.has_role(auth.uid(), 'faculty'));

-- Timetable: All authenticated can view
CREATE POLICY "Authenticated users can view timetable" ON public.timetable FOR SELECT TO authenticated USING (true);
CREATE POLICY "Admins can manage timetable" ON public.timetable FOR ALL USING (public.has_role(auth.uid(), 'admin'));

-- Fee structure: All authenticated can view
CREATE POLICY "Authenticated users can view fee structure" ON public.fee_structure FOR SELECT TO authenticated USING (true);
CREATE POLICY "Admins can manage fee structure" ON public.fee_structure FOR ALL USING (public.has_role(auth.uid(), 'admin'));

-- Fee payments: Students see own, admin can manage all
CREATE POLICY "Students can view own fees" ON public.fee_payments FOR SELECT 
  USING (student_id IN (SELECT id FROM public.students WHERE user_id = auth.uid()));
CREATE POLICY "Admins can manage fees" ON public.fee_payments FOR ALL USING (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Faculty can view fees" ON public.fee_payments FOR SELECT USING (public.has_role(auth.uid(), 'faculty'));

-- Hostel: Students see own, admin can manage all
CREATE POLICY "Students can view own hostel" ON public.hostel FOR SELECT 
  USING (student_id IN (SELECT id FROM public.students WHERE user_id = auth.uid()));
CREATE POLICY "Admins can manage hostel" ON public.hostel FOR ALL USING (public.has_role(auth.uid(), 'admin'));

-- Library books: All authenticated can view
CREATE POLICY "Authenticated users can view books" ON public.library_books FOR SELECT TO authenticated USING (true);
CREATE POLICY "Admins can manage books" ON public.library_books FOR ALL USING (public.has_role(auth.uid(), 'admin'));

-- Library transactions: Students see own, admin can manage all
CREATE POLICY "Students can view own transactions" ON public.library_transactions FOR SELECT 
  USING (student_id IN (SELECT id FROM public.students WHERE user_id = auth.uid()));
CREATE POLICY "Admins can manage transactions" ON public.library_transactions FOR ALL USING (public.has_role(auth.uid(), 'admin'));

-- Chatbot queries: Users see own, admin can see all
CREATE POLICY "Users can manage own queries" ON public.chatbot_queries FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "Admins can view all queries" ON public.chatbot_queries FOR SELECT USING (public.has_role(auth.uid(), 'admin'));

-- SGPA history: Students see own, faculty/admin see all
CREATE POLICY "Students can view own sgpa" ON public.sgpa_history FOR SELECT 
  USING (student_id IN (SELECT id FROM public.students WHERE user_id = auth.uid()));
CREATE POLICY "Admins can manage sgpa" ON public.sgpa_history FOR ALL USING (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Faculty can view sgpa" ON public.sgpa_history FOR SELECT USING (public.has_role(auth.uid(), 'faculty'));

-- Announcements: All authenticated can view active, admin can manage
CREATE POLICY "Authenticated users can view announcements" ON public.announcements FOR SELECT TO authenticated USING (is_active = true);
CREATE POLICY "Admins can manage announcements" ON public.announcements FOR ALL USING (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Faculty can create announcements" ON public.announcements FOR INSERT WITH CHECK (public.has_role(auth.uid(), 'faculty'));