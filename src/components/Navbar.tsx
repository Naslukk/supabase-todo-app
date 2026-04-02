import { message } from "antd";
import User from "../assets/user.png";
import { supabase } from "../lib/supabaseClient";
import { useAuth } from "../context/useAuth";
import { useEffect, useState, useRef } from "react";

interface UserProfile {
  id: string;
  username: string;
}

const Navbar: React.FC = () => {
  const { user } = useAuth();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const isMountedRef = useRef(true);

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();

    if (error) {
      message.error(error.message);
    }
  };

  useEffect(() => {
    const fetchUserProfile = async () => {
      if (user) {
        const { data, error } = await supabase
          .from("profiles")
          .select("*")
          .eq("id", user.id)
          .single();
        if (error) {
          message.error(error.message);
        } else if (isMountedRef.current) {
          setProfile(data);
        }
      } else {
        message.error("No user found");
      }
    };
    fetchUserProfile();
  }, [user]);
  return (
    <div className="w-full flex items-center justify-end px-6 bg-[#FFFFFF0A]">
      <div className="flex items-center gap-4 p-4 w-fit">
        {/* Avatar */}
        <div className="w-14 h-14 rounded-full bg-white/50 flex items-center justify-center overflow-hidden border-2 border-[#00FF82]">
          <img src={User} alt="User" className="w-full h-full object-cover" />
        </div>

        {/* User Info */}
        <div className="flex flex-col">
          <p className="text-white font-semibold text-sm">
            {profile?.username || "User"}
          </p>

          <button
            className="text-[#00FF82] text-xs mt-1 hover:text-white transition-all duration-75"
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
