import React, { useState } from "react";
import { CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { UploadFile } from "@/api/integrations";
import { UploadCloud, Image as ImageIcon, FileText, Trash2, Loader2 } from "lucide-react";

export default function FileUploadStep({ formData, updateFormData, onNext, onBack }) {
  const [isUploading, setIsUploading] = useState(false);
  const [activeTab, setActiveTab] = useState("photos");

  const handleFileChange = async (event, fileType) => {
    const selectedFiles = Array.from(event.target.files);
    setIsUploading(true);
    
    const currentUrls = fileType === 'photos' ? (formData.image_urls || []) : (formData.drawing_urls || []);
    const uploadedUrls = [...currentUrls];
    
    for (const file of selectedFiles) {
      try {
        const result = await UploadFile({ file });
        if (result && result.file_url) {
          uploadedUrls.push(result.file_url);
        }
      } catch (error) {
        console.error("Error uploading file:", error);
      }
    }
    
    if (fileType === 'photos') {
      updateFormData({ image_urls: uploadedUrls });
    } else {
      updateFormData({ drawing_urls: uploadedUrls });
    }
    setIsUploading(false);
  };
  
  const removeFile = (indexToRemove, fileType) => {
    if (fileType === 'photos') {
      const updatedUrls = (formData.image_urls || []).filter((_, index) => index !== indexToRemove);
      updateFormData({ image_urls: updatedUrls });
    } else {
      const updatedUrls = (formData.drawing_urls || []).filter((_, index) => index !== indexToRemove);
      updateFormData({ drawing_urls: updatedUrls });
    }
  };

  return (
    <>
      <CardHeader>
        <CardTitle className="text-xl">Add photos and files (optional)</CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="photos" className="flex items-center gap-2">
              <ImageIcon className="w-4 h-4" />
              Photos
            </TabsTrigger>
            <TabsTrigger value="drawings" className="flex items-center gap-2">
              <FileText className="w-4 h-4" />
              Plans & Drawings
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="photos" className="space-y-6 mt-6">
            <div className="text-center p-8 border-2 border-dashed border-gray-300 rounded-lg">
              <UploadCloud className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <Label htmlFor="photo-upload" className="text-orange-500 font-semibold cursor-pointer">
                Upload photos from your computer
              </Label>
              <Input 
                id="photo-upload" 
                type="file" 
                multiple 
                accept="image/*"
                className="hidden" 
                onChange={(e) => handleFileChange(e, 'photos')} 
                disabled={isUploading} 
              />
              <p className="text-xs text-gray-500 mt-2">Add up to 10 photos of your space</p>
              {isUploading && (
                <div className="flex items-center justify-center mt-4">
                  <Loader2 className="w-5 h-5 animate-spin mr-2" />
                  <p>Uploading photos...</p>
                </div>
              )}
            </div>

            {formData.image_urls && formData.image_urls.length > 0 && (
              <div>
                <h4 className="font-medium mb-3">Uploaded Photos:</h4>
                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-4">
                  {formData.image_urls.map((url, index) => (
                    <div key={index} className="relative group aspect-square">
                      <img src={url} alt={`upload-${index}`} className="w-full h-full object-cover rounded-md" />
                      <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all flex items-center justify-center">
                         <Button 
                           variant="destructive" 
                           size="icon" 
                           className="opacity-0 group-hover:opacity-100 transition-opacity h-8 w-8" 
                           onClick={() => removeFile(index, 'photos')}
                         >
                            <Trash2 className="h-4 w-4" />
                         </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </TabsContent>

          <TabsContent value="drawings" className="space-y-6 mt-6">
            <div className="text-center p-8 border-2 border-dashed border-gray-300 rounded-lg">
              <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <Label htmlFor="drawing-upload" className="text-orange-500 font-semibold cursor-pointer">
                Upload plans and drawings
              </Label>
              <Input 
                id="drawing-upload" 
                type="file" 
                multiple 
                accept=".pdf,.dwg,.png,.jpg,.jpeg"
                className="hidden" 
                onChange={(e) => handleFileChange(e, 'drawings')} 
                disabled={isUploading} 
              />
              <p className="text-xs text-gray-500 mt-2">Upload architectural plans, sketches, or technical drawings (PDF, DWG, JPG, PNG)</p>
              {isUploading && (
                <div className="flex items-center justify-center mt-4">
                  <Loader2 className="w-5 h-5 animate-spin mr-2" />
                  <p>Uploading files...</p>
                </div>
              )}
            </div>

            {formData.drawing_urls && formData.drawing_urls.length > 0 && (
              <div>
                <h4 className="font-medium mb-3">Uploaded Files:</h4>
                <div className="space-y-2">
                  {formData.drawing_urls.map((url, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
                      <div className="flex items-center gap-3">
                        <FileText className="w-5 h-5 text-gray-400" />
                        <span className="text-sm font-medium">Drawing {index + 1}</span>
                      </div>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        onClick={() => removeFile(index, 'drawings')}
                        className="h-8 w-8 text-red-500 hover:text-red-700"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </TabsContent>
        </Tabs>

        <div className="flex justify-between mt-8">
          <Button variant="outline" onClick={onBack}>
            Back
          </Button>
          <Button
            onClick={onNext}
            className="bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600"
          >
            Continue
          </Button>
        </div>
      </CardContent>
    </>
  );
}