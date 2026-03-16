import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Loader2, User, CheckCircle2, AlertCircle } from 'lucide-react';
import { useGetCallerUserProfile, useSaveCallerUserProfile } from '../hooks/useQueries';
import { toast } from 'sonner';

interface ProfileSettingsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const MIN_NAME_LENGTH = 3;
const MAX_NAME_LENGTH = 30;

// Validation function matching backend rules
function validateName(name: string): { isValid: boolean; error: string | null } {
  const trimmedName = name.trim();
  
  if (trimmedName.length === 0) {
    return { isValid: false, error: 'Name is required' };
  }
  
  if (trimmedName.length < MIN_NAME_LENGTH) {
    return { isValid: false, error: `Name must be at least ${MIN_NAME_LENGTH} characters` };
  }
  
  if (trimmedName.length > MAX_NAME_LENGTH) {
    return { isValid: false, error: `Name must be no longer than ${MAX_NAME_LENGTH} characters` };
  }
  
  // Check for invalid characters (only letters, digits, spaces allowed)
  const validCharPattern = /^[a-zA-Z0-9\s]+$/;
  if (!validCharPattern.test(trimmedName)) {
    return { isValid: false, error: 'Invalid characters in name' };
  }
  
  return { isValid: true, error: null };
}

export function ProfileSettingsDialog({ open, onOpenChange }: ProfileSettingsDialogProps) {
  const [name, setName] = useState('');
  const [hasChanges, setHasChanges] = useState(false);
  const [touched, setTouched] = useState(false);
  
  const { data: userProfile, isLoading: profileLoading } = useGetCallerUserProfile();
  const saveProfileMutation = useSaveCallerUserProfile();

  // Pre-fill the form with existing profile data
  useEffect(() => {
    if (userProfile) {
      setName(userProfile.name);
      setHasChanges(false);
      setTouched(false);
    }
  }, [userProfile]);

  const validation = validateName(name);
  const showError = touched && !validation.isValid;
  const canSave = validation.isValid && hasChanges;

  const handleNameChange = (value: string) => {
    setName(value);
    setHasChanges(value.trim() !== userProfile?.name);
    if (!touched) {
      setTouched(true);
    }
  };

  const handleBlur = () => {
    setTouched(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTouched(true);
    
    if (!validation.isValid || !hasChanges) return;

    try {
      await saveProfileMutation.mutateAsync({ name: name.trim() });
      toast.success('Profile updated successfully');
      setHasChanges(false);
      setTouched(false);
      onOpenChange(false);
    } catch (error: any) {
      console.error('Failed to update profile:', error);
      
      // Extract meaningful error message from backend
      let errorMessage = 'Could not update your name. Please try again.';
      
      if (error?.message) {
        if (error.message.includes('at least 3 characters')) {
          errorMessage = 'Name must be at least 3 characters long';
        } else if (error.message.includes('no longer than 30 characters')) {
          errorMessage = 'Name must be no longer than 30 characters';
        } else if (error.message.includes('Invalid characters')) {
          errorMessage = 'Invalid characters in name';
        } else if (error.message.includes('Unauthorized')) {
          errorMessage = error.message;
        }
      }
      
      toast.error(errorMessage);
    }
  };

  const handleCancel = () => {
    // Reset to original value
    if (userProfile) {
      setName(userProfile.name);
      setHasChanges(false);
      setTouched(false);
    }
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md backdrop-blur-xl bg-jungle-card/95 border-jungle-accent/40">
        <DialogHeader>
          <DialogTitle className="font-light tracking-wide flex items-center gap-2 text-jungle-foreground">
            <User className="w-5 h-5 text-jungle-glow" />
            Profile Settings
          </DialogTitle>
          <DialogDescription className="font-light tracking-wide text-jungle-muted">
            Update your profile information
          </DialogDescription>
        </DialogHeader>
        
        {profileLoading ? (
          <div className="flex items-center justify-center py-8">
            <Loader2 className="w-6 h-6 animate-spin text-jungle-glow" />
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="profile-name" className="font-light tracking-wide text-jungle-foreground">
                User name
              </Label>
              <Input
                id="profile-name"
                placeholder="Enter your name"
                value={name}
                onChange={(e) => handleNameChange(e.target.value)}
                onBlur={handleBlur}
                className={`font-light bg-jungle-bg/50 border-jungle-accent/40 text-jungle-foreground placeholder:text-jungle-muted ${
                  showError ? 'border-destructive focus-visible:ring-destructive' : ''
                }`}
                disabled={saveProfileMutation.isPending}
                autoFocus
                maxLength={MAX_NAME_LENGTH + 10}
              />
              
              {/* Validation feedback */}
              <div className="min-h-[20px]">
                {showError && validation.error && (
                  <div className="flex items-center gap-1.5 text-xs text-destructive font-light">
                    <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
                    <span>{validation.error}</span>
                  </div>
                )}
                {!showError && touched && validation.isValid && (
                  <p className="text-xs text-jungle-muted font-light">
                    {name.trim().length}/{MAX_NAME_LENGTH} characters
                  </p>
                )}
              </div>
            </div>
            
            <DialogFooter className="gap-2 sm:gap-0">
              <Button
                type="button"
                variant="outline"
                onClick={handleCancel}
                disabled={saveProfileMutation.isPending}
                className="font-light tracking-wide border-jungle-accent/40 text-jungle-foreground hover:bg-jungle-accent/20"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className="font-light tracking-wide bg-jungle-primary hover:bg-jungle-primary-hover text-jungle-foreground shadow-jungle-glow disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={saveProfileMutation.isPending || !canSave}
              >
                {saveProfileMutation.isPending ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Saving...
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="w-4 h-4 mr-2" />
                    Save changes
                  </>
                )}
              </Button>
            </DialogFooter>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
