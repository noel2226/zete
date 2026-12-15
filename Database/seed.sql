-- Sample listings for development.
INSERT INTO scholarships (
    title, category, organization, description, eligibility, application_url, deadline
)
VALUES
(
    'Community Technology Scholarship',
    'Scholarship',
    'Example Technology Foundation',
    'Tuition support for students pursuing technology-related degrees.',
    'Open to undergraduate students studying a technology-related field.',
    'https://example.com/technology-scholarship',
    '2027-03-15'
),
(
    'Future Teachers Scholarship',
    'Scholarship',
    'Example Education Trust',
    'A tuition award for students preparing for a career in teaching.',
    'Open to students enrolled in teacher education programs.',
    'https://example.com/teaching-scholarship',
    '2027-04-15'
),
(
    'Community Arts Scholarship',
    'Scholarship',
    'Example Arts Council',
    'Funding for students starting an undergraduate arts program.',
    'Applicants should submit a portfolio with their application.',
    'https://example.com/arts-scholarship',
    '2027-05-01'
);

INSERT INTO news (title, body)
VALUES (
    'Library opens a study room for exam season',
    'The Example Community Library has opened a quiet study room for students preparing for exams. Students can reserve an evening session at the library desk.'
);
