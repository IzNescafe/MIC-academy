-- Grant permissions to service_role
GRANT ALL ON profiles TO service_role;
GRANT ALL ON roles TO service_role;
GRANT ALL ON clubs TO service_role;
GRANT ALL ON club_members TO service_role;

-- Grant permissions to authenticated (RLS will filter)
GRANT SELECT ON roles TO authenticated;
GRANT SELECT, INSERT, UPDATE ON profiles TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON clubs TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON club_members TO authenticated;