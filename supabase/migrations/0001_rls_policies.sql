-- ROW LEVEL SECURITY SETTINGS

ALTER TABLE roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE departments ENABLE ROW LEVEL SECURITY;
ALTER TABLE employees ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;

ALTER TABLE permission_types ENABLE ROW LEVEL SECURITY;
ALTER TABLE leave_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE approval_actions ENABLE ROW LEVEL SECURITY;
ALTER TABLE leave_request_status_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE leave_attachments ENABLE ROW LEVEL SECURITY;

ALTER TABLE reports ENABLE ROW LEVEL SECURITY;
ALTER TABLE reporter_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE report_attachments ENABLE ROW LEVEL SECURITY;
ALTER TABLE report_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE admin_notes ENABLE ROW LEVEL SECURITY;
ALTER TABLE report_audit_logs ENABLE ROW LEVEL SECURITY;

ALTER TABLE internal_communications ENABLE ROW LEVEL SECURITY;
ALTER TABLE internal_communication_attachments ENABLE ROW LEVEL SECURITY;
ALTER TABLE internal_communication_reads ENABLE ROW LEVEL SECURITY;

ALTER TABLE onboarding_templates ENABLE ROW LEVEL SECURITY;
ALTER TABLE onboarding_template_tasks ENABLE ROW LEVEL SECURITY;
ALTER TABLE employee_onboardings ENABLE ROW LEVEL SECURITY;
ALTER TABLE employee_onboarding_tasks ENABLE ROW LEVEL SECURITY;
ALTER TABLE onboarding_documents ENABLE ROW LEVEL SECURITY;


-- 1. General Catalogues: Everyone can read
CREATE POLICY "Everyone can view roles" ON roles FOR SELECT TO authenticated USING (true);
CREATE POLICY "Everyone can view departments" ON departments FOR SELECT TO authenticated USING (true);
CREATE POLICY "Everyone can view permission_types" ON permission_types FOR SELECT TO authenticated USING (true);

-- 2. Employees & User Roles
CREATE POLICY "Employees can view own data and supervisors can view team" ON employees FOR SELECT TO authenticated USING (
    id = get_current_employee_id() 
    OR supervisor_id = get_current_employee_id()
    OR user_has_role('hr') 
    OR user_has_role('admin')
);

CREATE POLICY "Employees can view own roles" ON user_roles FOR SELECT TO authenticated USING (
    employee_id = get_current_employee_id()
    OR user_has_role('admin')
);

-- 3. Notifications
CREATE POLICY "Users can only see their own notifications" ON notifications FOR SELECT TO authenticated USING (
    user_id = get_current_employee_id()
);
CREATE POLICY "Users can update their own notifications" ON notifications FOR UPDATE TO authenticated USING (
    user_id = get_current_employee_id()
);

-- 4. Requests (Leave / Medical)
-- Employees can view own, supervisors can view team's, hr/admin can view all.
CREATE POLICY "View leave requests based on role" ON leave_requests FOR SELECT TO authenticated USING (
    employee_id = get_current_employee_id()
    OR employee_id IN (SELECT id FROM employees WHERE supervisor_id = get_current_employee_id())
    OR user_has_role('hr')
    OR user_has_role('admin')
);
-- Employees can create own
CREATE POLICY "Create own leave requests" ON leave_requests FOR INSERT TO authenticated WITH CHECK (
    employee_id = get_current_employee_id()
);
-- Employee can update own if in draft. HR/Supervisor can update based on flow.
CREATE POLICY "Update leave requests" ON leave_requests FOR UPDATE TO authenticated USING (
    (employee_id = get_current_employee_id() AND status IN ('draft'))
    OR employee_id IN (SELECT id FROM employees WHERE supervisor_id = get_current_employee_id()) -- supervisor can update logic handled in RPC/backend checks usually
    OR user_has_role('hr')
    OR user_has_role('admin')
);

-- Similar for attachments, histories, actions
CREATE POLICY "View leave attachments based on role" ON leave_attachments FOR SELECT TO authenticated USING (
    leave_request_id IN (SELECT id FROM leave_requests WHERE 
        employee_id = get_current_employee_id()
        OR employee_id IN (SELECT id FROM employees WHERE supervisor_id = get_current_employee_id())
        OR user_has_role('hr')
        OR user_has_role('admin')
    )
);
CREATE POLICY "Employees can create their leave attachments" ON leave_attachments FOR INSERT TO authenticated WITH CHECK (
    uploaded_by = get_current_employee_id()
);


-- 5. Whistleblowing Reports
-- Completely strict. No one can see anything unless they have compliance role OR use a Secure RPC with tracking_code+pin

CREATE POLICY "Only compliance can view reports directly" ON reports FOR SELECT TO authenticated USING (
    user_has_role('compliance')
);
CREATE POLICY "Anyone can insert a report" ON reports FOR INSERT TO anon, authenticated WITH CHECK (
    true
);
CREATE POLICY "Only compliance can update reports" ON reports FOR UPDATE TO authenticated USING (
    user_has_role('compliance')
);

CREATE POLICY "Only compliance can view reporter profiles" ON reporter_profiles FOR SELECT TO authenticated USING (user_has_role('compliance'));
CREATE POLICY "Anyone can insert reporter profile" ON reporter_profiles FOR INSERT TO anon, authenticated WITH CHECK (true);

-- Report Messages: compliance can view all, others via RPC (bypassing RLS)
CREATE POLICY "Only compliance can view messages" ON report_messages FOR SELECT TO authenticated USING (user_has_role('compliance'));
CREATE POLICY "Compliance can insert messages" ON report_messages FOR INSERT TO authenticated WITH CHECK (user_has_role('compliance') AND sender_type = 'admin');

-- Admin Notes
CREATE POLICY "Only compliance can view and insert admin notes" ON admin_notes FOR ALL TO authenticated USING (user_has_role('compliance'));
CREATE POLICY "Only compliance can view audit logs" ON report_audit_logs FOR SELECT TO authenticated USING (user_has_role('compliance'));


-- 6. Internal Communications
CREATE POLICY "Available to everyone based on targeting" ON internal_communications FOR SELECT TO authenticated USING (
    is_published = true 
    OR user_has_role('hr') 
    OR user_has_role('admin') 
    OR author_user_id = get_current_employee_id()
);
-- Insert/Update restricted to HR / Admin
CREATE POLICY "HR Admins can manage internal coms" ON internal_communications FOR ALL TO authenticated USING (
    user_has_role('hr') OR user_has_role('admin')
);

-- 7. Onboarding
CREATE POLICY "Everyone views onboarding templates" ON onboarding_templates FOR SELECT TO authenticated USING (true);
CREATE POLICY "Everyone views template tasks" ON onboarding_template_tasks FOR SELECT TO authenticated USING (true);

CREATE POLICY "View employee onboardings by hierarchy" ON employee_onboardings FOR SELECT TO authenticated USING (
    employee_id = get_current_employee_id()
    OR employee_id IN (SELECT id FROM employees WHERE supervisor_id = get_current_employee_id())
    OR user_has_role('hr')
    OR user_has_role('admin')
);

CREATE POLICY "View onboarding tasks" ON employee_onboarding_tasks FOR SELECT TO authenticated USING (
    onboarding_id IN (
        SELECT id FROM employee_onboardings WHERE 
            employee_id = get_current_employee_id()
            OR employee_id IN (SELECT id FROM employees WHERE supervisor_id = get_current_employee_id())
            OR user_has_role('hr')
            OR user_has_role('admin')
    )
);

CREATE POLICY "Admin HR manage onboarding" ON employee_onboardings FOR ALL TO authenticated USING (
    user_has_role('hr') OR user_has_role('admin')
);
CREATE POLICY "Update onboarding tasks" ON employee_onboarding_tasks FOR UPDATE TO authenticated USING (
    -- employee can update their own tasks (completed)
    assigned_to_employee_id = get_current_employee_id()
    OR onboarding_id IN (SELECT id FROM employee_onboardings WHERE employee_id IN (SELECT id FROM employees WHERE supervisor_id = get_current_employee_id()))
    OR user_has_role('hr') OR user_has_role('admin')
);

