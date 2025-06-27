import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { insertConsultationSchema, type InsertConsultation } from "@shared/schema";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";

export default function ContactSection() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [privacyDialogOpen, setPrivacyDialogOpen] = useState(false);

  const form = useForm<InsertConsultation>({
    resolver: zodResolver(insertConsultationSchema),
    defaultValues: {
      name: "",
      phone: "",
      interest: "",
      message: "",
      privacyConsent: false,
      marketingConsent: false
    }
  });

  const createConsultationMutation = useMutation({
    mutationFn: async (data: InsertConsultation) => {
      // Google Sheets webhook URL - replace with your actual Google Apps Script webhook
      const GOOGLE_SHEETS_WEBHOOK = "https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec";
      
      const formData = new FormData();
      formData.append('name', data.name);
      formData.append('phone', data.phone);
      formData.append('interest', data.interest);
      formData.append('message', data.message);
      formData.append('privacyConsent', data.privacyConsent ? 'Y' : 'N');
      formData.append('marketingConsent', data.marketingConsent ? 'Y' : 'N');
      formData.append('timestamp', new Date().toISOString());
      
      const response = await fetch(GOOGLE_SHEETS_WEBHOOK, {
        method: 'POST',
        body: formData,
        mode: 'no-cors' // Required for Google Apps Script
      });
      
      return { success: true };
    },
    onSuccess: () => {
      toast({
        title: "문의가 정상적으로 접수되었습니다",
        description: "빠른 시일 내에 연락드리겠습니다.",
      });
      form.reset();
    },
    onError: (error) => {
      toast({
        title: "오류 발생",
        description: "상담 신청 중 오류가 발생했습니다. 다시 시도해 주세요.",
        variant: "destructive",
      });
      console.error("Failed to create consultation:", error);
    }
  });

  const onSubmit = (data: InsertConsultation) => {
    createConsultationMutation.mutate(data);
  };

  const interestOptions = [
    { value: "franchise", label: "가맹점 창업" },
    { value: "menu", label: "메뉴 문의" },
    { value: "other", label: "기타 문의" }
  ];

  return (
    <section id="contact" className="py-12 sm:py-16 lg:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-12 sm:mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-noidea-dark mb-4 px-4">
            상담 신청
          </h2>
          <p className="text-lg sm:text-xl text-noidea-light-gray px-4">
            궁금한 점이 있으시면 언제든 연락주세요
          </p>
        </motion.div>
        
        <motion.div 
          className="max-w-2xl mx-auto glass-effect rounded-2xl p-6 sm:p-8 shadow-lg hover:shadow-xl transition-all duration-300"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-medium text-noidea-gray">이름</FormLabel>
                      <FormControl>
                        <Input 
                          placeholder="성함을 입력해주세요" 
                          className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-noidea-blue focus:border-transparent"
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="phone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-medium text-noidea-gray">연락처</FormLabel>
                      <FormControl>
                        <Input 
                          type="tel"
                          placeholder="연락처를 입력해주세요" 
                          className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-noidea-blue focus:border-transparent"
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              
              <FormField
                control={form.control}
                name="interest"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-medium text-noidea-gray">관심 분야</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-noidea-blue focus:border-transparent">
                          <SelectValue placeholder="선택해주세요" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {interestOptions.map((option) => (
                          <SelectItem key={option.value} value={option.value}>
                            {option.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="message"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-medium text-noidea-gray">문의 내용</FormLabel>
                    <FormControl>
                      <Textarea 
                        rows={4}
                        placeholder="문의하실 내용을 자세히 적어주세요" 
                        className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-noidea-blue focus:border-transparent resize-none"
                        {...field} 
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              {/* Privacy Consent */}
              <div className="space-y-4 border-t pt-6">
                <FormField
                  control={form.control}
                  name="privacyConsent"
                  render={({ field }) => (
                    <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                      <FormControl>
                        <Checkbox
                          checked={field.value}
                          onCheckedChange={field.onChange}
                          className="mt-1"
                        />
                      </FormControl>
                      <div className="space-y-1 leading-none">
                        <FormLabel className="text-sm font-medium">
                          [필수] 개인정보 수집·이용 동의{" "}
                          <Dialog open={privacyDialogOpen} onOpenChange={setPrivacyDialogOpen}>
                            <DialogTrigger asChild>
                              <button
                                type="button"
                                className="text-noidea-blue underline hover:text-blue-700"
                                onClick={() => setPrivacyDialogOpen(true)}
                              >
                                자세히 보기
                              </button>
                            </DialogTrigger>
                            <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
                              <DialogHeader>
                                <DialogTitle>개인정보 수집·이용 동의서</DialogTitle>
                                <DialogDescription>
                                  노아이디어피자의 개인정보 수집 및 이용에 대한 상세 안내입니다.
                                </DialogDescription>
                              </DialogHeader>
                              <div className="space-y-4 text-sm">
                                <div>
                                  <h4 className="font-semibold mb-2">1. 개인정보 수집·이용 목적</h4>
                                  <p className="text-gray-600">상담 신청 접수, 상담 서비스 제공, 문의사항 답변</p>
                                </div>
                                <div>
                                  <h4 className="font-semibold mb-2">2. 수집하는 개인정보 항목</h4>
                                  <p className="text-gray-600">필수항목: 이름, 연락처, 관심분야, 문의내용</p>
                                </div>
                                <div>
                                  <h4 className="font-semibold mb-2">3. 개인정보 보유 및 이용기간</h4>
                                  <p className="text-gray-600">상담 완료 후 3년간 보관 (관련 법령에 따라 보관)</p>
                                </div>
                                <div>
                                  <h4 className="font-semibold mb-2">4. 동의 거부 권리</h4>
                                  <p className="text-gray-600">
                                    개인정보 수집·이용에 대한 동의를 거부할 수 있으나, 동의하지 않을 경우 상담 서비스 이용이 제한될 수 있습니다.
                                  </p>
                                </div>
                                <div className="pt-4 border-t">
                                  <p className="text-xs text-gray-500">
                                    개인정보보호법에 따라 위와 같이 개인정보를 수집·이용하는데 동의하십니까?
                                  </p>
                                </div>
                              </div>
                            </DialogContent>
                          </Dialog>
                        </FormLabel>
                        <FormMessage />
                      </div>
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="marketingConsent"
                  render={({ field }) => (
                    <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                      <FormControl>
                        <Checkbox
                          checked={field.value}
                          onCheckedChange={field.onChange}
                          className="mt-1"
                        />
                      </FormControl>
                      <div className="space-y-1 leading-none">
                        <FormLabel className="text-sm">
                          [선택] 마케팅 정보 수신 동의 (이벤트, 프로모션 정보 제공)
                        </FormLabel>
                      </div>
                    </FormItem>
                  )}
                />
              </div>
              
              <Button 
                type="submit" 
                disabled={createConsultationMutation.isPending}
                className="w-full bg-noidea-blue text-white py-3 sm:py-4 rounded-lg font-medium text-base sm:text-lg hover:bg-blue-700 transition-colors"
              >
                {createConsultationMutation.isPending ? "접수 중..." : "상담 신청하기"}
              </Button>
            </form>
          </Form>
        </motion.div>
      </div>
    </section>
  );
}
